# Demo Web Shop — UI & API Test Automation

Automated tests for two targets:

- **Part A — UI:** [Demo Web Shop](https://demowebshop.tricentis.com/) with **Playwright + TypeScript**, using the **Page Object Model (POM)**.
- **Part C — API:** [JSONPlaceholder `/users`](https://jsonplaceholder.typicode.com/users) with a **Postman** collection run from the command line by **Newman** (in [`/api-tests`](api-tests)).

Every run produces an **Allure report** and an **HTML report**. The UI reports include screenshots of each step.

---

## Tech stack

| Area | Tools |
|---|---|
| UI automation | [Playwright Test](https://playwright.dev/) 1.x, TypeScript, Page Object Model + Playwright fixtures |
| API automation | Postman collection v2.1, [Newman](https://github.com/postmanlabs/newman) |
| Reports | Allure ([allure-playwright](https://www.npmjs.com/package/allure-playwright), [newman-reporter-allure](https://www.npmjs.com/package/newman-reporter-allure), allure-commandline), Playwright HTML reporter, [newman-reporter-htmlextra](https://www.npmjs.com/package/newman-reporter-htmlextra) |
| CI | GitHub Actions (`.github/workflows/tests.yml`) |

---

## Test scenarios

### Part A — UI (`tests/`)

| # | Spec | What it does |
|---|---|---|
| Q1 | `q1-invalid-login.spec.ts` | Logs in with an unknown email and a wrong password. Checks that the error *"Login was unsuccessful… No customer account found"* is shown and that the user is still logged out: the user stays on `/login`, the **Log in** link is visible and there is no **Log out** link. |
| Q2 | `q2-register-add-to-cart.spec.ts` | Registers a new customer with unique data, logs out, then logs in with the new account. Opens **Books → Fiction** and adds it to the cart. Checks that the cart has exactly that product with quantity **1**. |
| Q3 | `q3-search-checkout-e2e.spec.ts` | Precondition: registers a new customer. Then: searches **"Computing"** → checks that **Computing and Internet** is in the results → opens it → sets the quantity to **3** → adds it to the cart → checks the cart subtotal (30.00) → ticks **I agree** → goes through checkout (billing address, shipping address, shipping method, Cash On Delivery, payment info, confirm). Then checks *"Your order has been successfully processed!"*, opens **order details** and checks the order number, product, price, quantity, total, billing address and payment method. |

Each scenario creates its own data, so any spec can run on its own or with the others in any order.

### Part C — API (`api-tests/`)

| # | Request | Checks |
|---|---|---|
| 1 | `GET /users` | Status **200** · JSON · non-empty array · user information present · every user has `id`, `name`, `email` · saves a random user's `id` in the variable **`userId`** |
| 2 | `PUT /users/{{userId}}` | Updates **only** `name`, `email` and `company.name` with dynamic data (`{{$randomFirstName}}`, `{{$randomCompanyName}}`, …). Checks: status **200** · returned `id` equals `userId` · `phone` not empty · returned `name` (and `email`, `company.name`) equal the updated values |

Every request checks the status code. More detail is in [`api-tests/README.md`](api-tests/README.md).

---

## Project structure

```
demowebshop-automation/
├── pages/                     # Page Object Model
│   ├── BasePage.ts            #   shared header locators + screenshot helper
│   ├── LoginPage.ts
│   ├── RegisterPage.ts
│   ├── CategoryPage.ts
│   ├── ProductPage.ts
│   ├── SearchPage.ts
│   ├── CartPage.ts
│   ├── CheckoutPage.ts
│   ├── OrderCompletedPage.ts
│   └── OrderDetailsPage.ts
├── fixtures/pages.ts          # injects page objects into tests
├── tests/                     # one spec per question
│   ├── q1-invalid-login.spec.ts
│   ├── q2-register-add-to-cart.spec.ts
│   └── q3-search-checkout-e2e.spec.ts
├── test-data/                 # static test data (products, invalid login)
├── utils/                     # dynamic data factory, text helpers
├── api-tests/                 # Part C — Postman collection + environment
│   ├── JSONPlaceholder-Users.postman_collection.json
│   ├── JSONPlaceholder.postman_environment.json
│   └── README.md
├── scripts/
│   ├── run-ui.mjs             # Playwright run + Allure report (always)
│   ├── run-api.mjs            # Newman run + HTML + Allure report (always)
│   └── run-all.mjs            # UI then API
├── .github/workflows/tests.yml
├── playwright.config.ts
└── package.json
```

---

## Setup

### Prerequisites

- **Node.js 18+** (tested with Node 20 and 26)
- **Java 8+** (needed by the Allure command line to build the report). Check with `java -version`.
- Git

### Install

```bash
git clone <repo-url>
cd demowebshop-automation
npm install
npx playwright install chromium
```

Newman, the Newman reporters and the Allure CLI are installed locally by `npm install`. No global install is needed.

---

## Running the tests

### UI — each scenario on its own

```bash
npm run test:q1      # Q1 - Invalid login
npm run test:q2      # Q2 - Register + add product to cart
npm run test:q3      # Q3 - Search -> checkout -> order details (E2E)
```

### UI — all three in sequence (Q1 → Q2 → Q3)

```bash
npm test
```

Add `--headed` to watch the browser, e.g. `npm run test:headed` or `npm run test:q3 -- --headed`.

### API — Newman

```bash
npm run test:api         # whole collection: GET, then PUT
npm run test:api:get     # only the GET request
npm run test:api:put     # only the PUT request (fetches a user first if userId is not set)
```

### Everything (UI + API)

```bash
npm run test:all
```

> The `npm` scripts call `scripts/run-*.mjs`. These scripts **always** build the Allure report after the run, even if tests fail, and exit with the test result code. Plain `npx playwright test` also works, but it only writes `allure-results/`. Build the report afterwards with `npm run report:allure`.

---

## Reports

Each run writes fresh reports:

| Suite | Allure report | HTML report |
|---|---|---|
| UI | `allure-report/` | `playwright-report/` |
| API | `api-tests/reports/allure-report/` | `api-tests/reports/api-report.html` |

Open them:

```bash
npm run report:allure:open        # UI  - Allure
npm run report:html:open          # UI  - Playwright HTML
npm run report:api:allure:open    # API - Allure
npm run report:api:html:open      # API - htmlextra HTML (macOS "open"; on Windows/Linux open the file directly)
```

**Screenshots:** every UI test gets a screenshot at the end (`screenshot: 'on'`). Each spec also attaches a full-page screenshot at its key steps (search results, cart, confirmation, order details, …). Screenshots appear under each step in Allure and in the Playwright HTML report. On failure, the trace and video are kept as well.

Rebuild the UI Allure report from existing results:

```bash
npm run report:allure
```

---

## Git workflow

Each question was built on its own branch and merged into `main` with `--no-ff`, so every merge shows in the history:

| Branch | Content |
|---|---|
| `feature/q1-invalid-login` | LoginPage, Q1 spec |
| `feature/q2-register-add-to-cart` | RegisterPage, CategoryPage, ProductPage, CartPage, data factory, Q2 spec |
| `feature/q3-search-checkout-e2e` | SearchPage, CheckoutPage, OrderCompleted/OrderDetails pages, Q3 spec |
| `feature/api-tests-jsonplaceholder` | Postman collection + environment, Newman runner, reports |
| `docs/readme-and-ci` | README and GitHub Actions workflow |

```bash
git log --oneline --graph --all
```

---

## Notes

- Demo Web Shop is a shared public demo, so each run registers a **new customer** with a unique email (`utils/dataFactory.ts`). This keeps the tests independent of each other and of earlier runs.
- Product names are matched **exactly**, so *"Fiction"* does not also match *"Fiction EX"*.
- JSONPlaceholder does not really save changes. The PUT response echoes the body that was sent, which is why the PUT sends the full user object with only the three fields changed.
- Tests run with 1 worker (`fullyParallel: false`), so the "all together" run is sequential and the reports are easy to follow.
