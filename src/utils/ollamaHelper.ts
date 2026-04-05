import { TestCase } from '../types';

export async function generateTestCases(feature: string): Promise<string> {
  let raw = '';

  try {
    const response = await fetch('http://localhost:11434/api/generate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: 'tinyllama',
        prompt: `Generate test cases for "${feature}" in JSON format.
Rules:
- Each test case must be unique
- Use placeholders: <valid email>, <password>, <invalid email>, <incorrect password>
- Steps contain only user actions
- expectedResult contains only the outcome
- No explanations, no markdown, no code fences
- Return ONLY a valid JSON array

Format:
[
  {
    "title": "Login with valid credentials",
    "steps": ["Enter email: <valid email>", "Enter password: <password>", "Click login"],
    "expectedResult": "User is logged in successfully"
  }
]`,
        stream: false,
      }),
    });

    if (!response.ok) throw new Error(`Ollama returned ${response.status}`);
    const data = await response.json();
    raw = (data.response ?? '').trim().replace(/```json|```/gi, '').trim();
  } catch (err) {
    console.warn('⚠️  Ollama unavailable, using fallback:', err);
    return fallback();
  }

  const match = raw.match(/\[[\s\S]*\]/);
  if (match) {
    try {
      JSON.parse(match[0]);
      return match[0];
    } catch {
      console.warn('⚠️  Extracted JSON invalid, using fallback.');
    }
  }

  return fallback();
}

function fallback(): string {
  const cases: TestCase[] = [
    {
      title: 'Login with valid credentials',
      steps: ['Enter email: <valid email>', 'Enter password: <password>', 'Click login'],
      expectedResult: 'User is logged in successfully',
    },
    {
      title: 'Login with invalid email',
      steps: ['Enter email: <invalid email>', 'Enter password: <password>', 'Click login'],
      expectedResult: 'Invalid credentials. Please try again.',
    },
    {
      title: 'Login with incorrect password',
      steps: ['Enter email: <valid email>', 'Enter password: <incorrect password>', 'Click login'],
      expectedResult: 'Invalid credentials. Please try again.',
    },
  ];
  return JSON.stringify(cases);
}
