# Amazon Playwright Automation Framework

[![Playwright Tests](https://github.com/YOUR_GITHUB_USERNAME/amazon-playwright-framework/actions/workflows/playwright.yml/badge.svg)](https://github.com/YOUR_GITHUB_USERNAME/amazon-playwright-framework/actions/workflows/playwright.yml)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178c6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Playwright](https://img.shields.io/badge/Playwright-1.45-45ba4b?logo=playwright&logoColor=white)](https://playwright.dev/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

A production-grade Playwright automation framework demonstrating **multi-layer test design** — covering UI end-to-end flows and REST API contract testing. Built to reflect Senior QA Lead standards: typed fixtures, clean Page Object Model, CI/CD integration, and dual reporting (HTML + Allure).

> Amazon UI tests cover public browsing and search behaviour only. No login, checkout, payment, or account-specific workflows are automated.

---

## Architecture & Design Principles

| Principle | Implementation |
|-----------|---------------|
| **Page Object Model** | Each page encapsulates its own locators and actions — tests read as specifications |
| **Type-safe test data** | TypeScript interfaces enforce compile-time safety on all fixtures |
| **Separation of concerns** | UI tests and API tests run in isolated Playwright projects with separate base URLs |
| **CI-first design** | Zero-credential E2E tests run in any headless environment; no secrets required |
| **Layered reporting** | HTML report for quick CI feedback; Allure for rich visual artefacts with step traces |

---

## Project Structure

```
├── pages/                           # Page Object classes
│   ├── AmazonHomePage.ts            # Search box, navigation
│   ├── AmazonSearchResultsPage.ts   # Result cards, product links
│   └── AmazonProductPage.ts         # Title, price, Add to Cart CTA
│
├── tests/
│   ├── fixtures/
│   │   └── testData.ts              # Typed test data (interfaces + constants)
│   ├── ui/
│   │   ├── amazon-search.spec.ts    # Search smoke + negative tests
│   │   └── amazon-cart.spec.ts      # E2E: home → search → product → cart CTA
│   └── api/
│       └── users.api.spec.ts        # Contract, chained flow & NFR tests
│
├── .github/workflows/
│   └── playwright.yml               # CI pipeline — runs tests, uploads both reports
│
├── playwright.config.ts             # Multi-project config (ui + api)
├── .env.example                     # Environment variable template
└── tsconfig.json
```

---

## Test Coverage

### UI Tests — Chromium

| Test | Category | What it validates |
|------|----------|-------------------|
| Search returns relevant results | Smoke | Keyword present in results page URL and first card visible |
| Product links are visible | Smoke | Clickable `/dp/` links rendered in result cards |
| **E2E: Search → Product → Add to Cart** | Regression | Full flow: home page → search → open first result → assert title, price, and Add to Cart button visible + enabled |
| Graceful handling of no-results search | Negative | Obscure term doesn't error; search container stays intact |

### API Tests — JSONPlaceholder

| Test | Category | What it validates |
|------|----------|-------------------|
| GET user by id | Contract | Status 200 + id and email schema present |
| GET missing user returns 404 | Negative | Boundary condition on non-existent resource |
| POST create user echoes payload | Contract | Status 201 + all submitted fields mirrored in response body |
| **Chained: GET user → GET user's posts** | Integration | Extracts `user.id` and validates cross-resource relationship — every post's `userId` matches |
| GET /users/1 responds within 2000 ms | NFR | Baseline response-time assertion |

---

## Local Setup

```bash
# 1. Clone the repository
git clone https://github.com/YOUR_GITHUB_USERNAME/amazon-playwright-framework.git
cd amazon-playwright-framework

# 2. Install dependencies
npm ci

# 3. Install Playwright browsers
npx playwright install --with-deps

# 4. Copy environment config (optional — defaults are set in playwright.config.ts)
cp .env.example .env
```

---

## Running Tests

```bash
npm test                  # Full suite (UI + API)
npm run test:ui           # UI tests only (headless)
npm run test:ui:headed    # UI tests in headed mode — useful for local debugging
npm run test:api          # API tests only
```

---

## Reports

```bash
# Playwright HTML report
npm run report:html

# Allure report (requires allure CLI — npm i -g allure-commandline)
npm run report:allure
```

---

## CI / GitHub Actions

Every push and pull request to `main` triggers the full test suite on `ubuntu-latest`. Both **Allure** and **Playwright HTML** reports are uploaded as job artefacts, retained for 7 days.

```
Push / PR to main
    └── Install deps & browsers
    └── Run all tests (UI + API, parallel workers)
    └── Generate Allure report
    └── Upload allure-report artifact
    └── Upload playwright-html-report artifact
```

---

## Environment Variables

Copy `.env.example` to `.env` to override defaults.

```bash
BASE_URL=https://www.amazon.in
API_BASE_URL=https://jsonplaceholder.typicode.com
```

---

## Tech Stack

- [Playwright](https://playwright.dev/) — browser automation and API testing
- [TypeScript](https://www.typescriptlang.org/) — type safety across all layers
- [Allure](https://allurereport.org/) — visual test reporting with step traces and screenshots
- [ESLint + Prettier](https://eslint.org/) — consistent code style
- [GitHub Actions](https://github.com/features/actions) — CI/CD pipeline
