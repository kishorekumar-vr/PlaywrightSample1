# Playwright Automation Requirements

## 📌 Project Overview
This project aims to implement automated testing for both **UI** and **API** layers using [Playwright](https://playwright.dev/).  
The goal is to ensure application stability, improve regression coverage, and enable faster feedback during CI/CD pipelines.

---

## 🎯 Objectives
- Automate **UI workflows** across major browsers (Chromium, Firefox, WebKit).
- Automate **API endpoints** validation with request/response assertions.
- Integrate tests into CI/CD pipelines (GitHub Actions / Azure DevOps / Jenkins).
- Provide clear reporting and logging for test runs.

---

## 🖥️ UI Automation Requirements
- **Scope**:
  - Login and authentication flows
  - Navigation across key modules
  - Form submissions and validations
  - Error handling and toast notifications
  - Cross-browser compatibility checks

- **Technical Requirements**:
  - Use Playwright Test runner
  - Page Object Model (POM) for maintainability
  - Screenshots on failure
  - Parallel execution support
  - Environment-based configuration (dev, staging, prod)

---

## 🌐 API Automation Requirements
- **Scope**:
  - Authentication endpoints (login, refresh token)
  - CRUD operations for core resources
  - Error scenarios (400, 401, 403, 404, 500)
  - Performance baseline checks (response time < 2s)

- **Technical Requirements**:
  - Use Playwright’s `request` context for API calls
  - JSON schema validation for responses
  - Data-driven tests (parameterized inputs)
  - Reusable utility functions for common API calls
  - Environment-based configuration (base URL, tokens)

---

## ⚙️ Test Execution
- **Local Execution**:
  - `npx playwright test --project=chromium`
  - `npx playwright test api`

- **CI/CD Integration**:
  - Run tests on pull requests
  - Generate HTML and JUnit reports
  - Upload artifacts (screenshots, logs)

---

## 📊 Reporting
- Playwright HTML Reporter
- JUnit XML for CI integration
- Custom logging for API responses

---

## 📂 Folder Structure
