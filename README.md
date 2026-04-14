# 🚀 Playwright Self-Healing Automation Framework

## 📌 Overview

This project is an advanced **Playwright-based automation framework** with a custom-built **AI-style self-healing locator system**.

It automatically detects locator failures and dynamically recovers using fallback strategies, reducing test flakiness and maintenance effort.

---

## 🔥 Key Features

* ✅ Self-Healing Locator Engine
* 🧠 Memory-Based Locator Learning
* 📊 Scoring System for Best Locator Selection
* 🧪 Data-Driven Testing
* 🧱 Page Object Model (POM)
* 📲 Slack Integration for Test Reporting
* 📈 Allure Reporting Support

---

## 🧠 How It Works

1. Test tries original locator
2. If failed → triggers healing engine
3. Multiple strategies evaluated (role, text, attributes)
4. Best locator selected using scoring
5. Locator stored in memory for future runs

---

## 🏗️ Project Structure

* `framework/core` → Self-healing logic
* `framework/reporting` → Reporting & tracking
* `pages` → Page Object Model
* `tests` → Test cases
* `utils` → Helper functions

---

## ▶️ Run Tests

```bash
npm install
npx playwright install
npx playwright test
```

---

## 📊 Sample Output

```bash
🔥 Healing triggered → login
🧠 Healed: login (score: 10)
💾 Saved locator for login
⚡ Using memory for login
```

---

## 🎯 Use Case

This framework reduces:

* Flaky tests
* Maintenance effort
* Locator dependency issues

---

## 💼 Author

**Hemanth U R**
QA Automation Engineer

