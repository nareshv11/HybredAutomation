# 🚀 Hybrid Automation Framework (Playwright + API + DB + Allure)

## 📌 Overview

This project is a **Hybrid Test Automation Framework** built using modern tools to validate:

* UI (Browser Automation)
* API (Backend Validation)
* Database (Data Integrity)

---

## 🧰 Tech Stack

* TypeScript
* Playwright
* Axios
* Node.js
* Allure Reports

---

## 📁 Project Structure

```
automationexercise/
├── src/
│   ├── pages/               # Page Object Model (POM)
│   ├── helpers/             # API & DB helpers
│   ├── utils/               # Test data & AI utilities
│   ├── types/               # Shared interfaces
│   └── tests/
│       ├── ui/              # UI tests
│       ├── api/             # API tests
│       └── db/              # DB tests
```

---

## ⚙️ Setup

```bash
npm install
npx playwright install chromium
```

---

## 🔐 Environment Variables

Create `.env` file:

```
BASE_URL=https://automationexercise.com
LOGIN_EMAIL=your@email.com
LOGIN_PASSWORD=yourpassword
DATABASE_URL=your_database_connection
```

---

## ▶️ Run Tests

```bash
npx playwright test
```

Run specific tests:

```bash
npx playwright test src/tests/ui
npx playwright test src/tests/api
```

---

## 📊 Allure Reporting

```bash
npm run allure:generate
npm run allure:open
```

---

## 🔥 Features

* Page Object Model (POM)
* UI + API + DB validation
* Environment-based configuration
* Dynamic test data generation (Faker)
* AI-based test generation (Ollama)
* Allure reporting (screenshots, logs)

---

## 🧪 Example DB Query

```ts
import { Pool } from 'pg';

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

async function getUserByEmail(email: string) {
  const res = await pool.query(
    'SELECT * FROM users WHERE email = $1',
    [email]
  );
  return res.rows[0];
}
```

---

## 🚀 Future Enhancements

* CI/CD integration (GitHub Actions)
* Parallel execution optimization
* Test data management layer

---

## 👨‍💻 Author

Naresh
