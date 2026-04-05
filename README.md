# AutomationExercise — Playwright Test Suite

Full test coverage for [automationexercise.com](https://automationexercise.com) with **UI**, **API**, and **DB** layers using the Page Object Model pattern.

---

## Project Structure

```
automationexercise/
├── src/
│   ├── pages/               # POM — one class per page
│   │   ├── BasePage.ts
│   │   ├── LoginPage.ts
│   │   ├── SignupPage.ts
│   │   ├── ProductPage.ts
│   │   └── CartPage.ts
│   │
│   ├── helpers/             # Reusable service classes
│   │   ├── ApiHelper.ts     # All API calls (auth, users, products, brands)
│   │   └── DbHelper.ts      # Simulated DB queries
│   │
│   ├── utils/               # Utilities
│   │   ├── testData.ts      # Faker-based data generators
│   │   ├── ollamaHelper.ts  # Ollama AI test case generation
│   │   └── testGenerator.ts # Writes generated tests to disk
│   │
│   ├── types/
│   │   └── index.ts         # Shared TypeScript interfaces
│   │
│   └── tests/
│       ├── ui/              # Browser-driven tests (Chromium)
│       │   ├── login.spec.ts
│       │   ├── signup.spec.ts
│       │   ├── productCart.spec.ts
│       │   ├── aiGenerated.spec.ts
│       │   └── aiTestCases.spec.ts
│       │
│       ├── api/             # API tests (no browser)
│       │   ├── login.spec.ts
│       │   ├── products.spec.ts
│       │   └── users.spec.ts
│       │
│       └── db/              # DB layer tests (no browser)
│           └── users.spec.ts
│
├── .env                     # Environment variables (gitignored)
├── playwright.config.ts
└── package.json
```

---

## Setup

```bash
npm install
npx playwright install chromium
```

Create a `.env` file in the root:

```env
BASE_URL=https://automationexercise.com
LOGIN_EMAIL=your@email.com
LOGIN_PASSWORD=YourPassword
```

---

## Running Tests

| Command | What it runs |
|---|---|
| `npm test` | All tests (UI + API + DB) |
| `npm run test:ui` | UI tests only |
| `npm run test:api` | API tests only |
| `npm run test:db` | DB tests only |
| `npm run allure` | Run all + open Allure report |

---

## Layers Explained

### UI (`src/tests/ui/`)
Browser-driven tests using Playwright + POM. Each page class encapsulates all locators and actions — tests stay clean and readable.

### API (`src/tests/api/`)
Direct HTTP tests using Playwright's `APIRequestContext`. Covers auth, product listing/search, brand listing, and full user CRUD.

### DB (`src/tests/db/`)
Unit-style tests against the `DbHelper` class. In a real project, replace the in-memory array in `DbHelper.ts` with a real DB client (e.g. `pg`, `mysql2`, `sqlite3`).

### AI Test Generation (`src/tests/ui/aiTestCases.spec.ts`)
Calls a local Ollama instance to generate test cases, parses the JSON response, maps placeholders to real credentials, derives assertions from the expected result, and writes a `aiGenerated.spec.ts` file to disk.

---

## Replacing the DB with a Real Database

Open `src/helpers/DbHelper.ts` and swap the `usersTable` array for real queries:

```ts
// Example with pg (PostgreSQL)
import { Pool } from 'pg';
const pool = new Pool({ connectionString: process.env.DATABASE_URL });

async getUserByEmail(email: string) {
  const res = await pool.query('SELECT * FROM users WHERE email = $1', [email]);
  return res.rows[0];
}
```
