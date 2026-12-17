# API Tests — JSONPlaceholder `/users` (Part C)

Postman collection run from the command line with **Newman**.

| File | What it is |
|---|---|
| `JSONPlaceholder-Users.postman_collection.json` | The collection (import into Postman or run with Newman) |
| `JSONPlaceholder.postman_environment.json` | Environment with `baseUrl = https://jsonplaceholder.typicode.com` |
| `reports/` | Generated on every run: `api-report.html` (htmlextra) and `allure-report/` (git-ignored) |

## Requests

| # | Request | Checks |
|---|---|---|
| 1 | `GET {{baseUrl}}/users` | Status **200** · JSON · non-empty array · each user has user information (username, address, phone, website, company) · each user has `id`, `name`, `email` · ids unique · saves a random user's `id` to **`userId`** |
| 2 | `PUT {{baseUrl}}/users/{{userId}}` | Pre-request builds the body from the saved user and changes **only** `name`, `email` and `company.name` using Postman dynamic data (`$randomFirstName`, `$randomLastName`, `$randomUserName`, `$randomCompanyName`). Tests: status **200** · URL uses `userId` · returned `id` equals `userId` · `phone` not empty · `name`, `email`, `company.name` equal the updated values · other fields unchanged |

Every request validates the response status code.

> PUT replaces the whole resource, so the full user object from the GET is sent with only the three fields changed. That is why `phone` is still present and non-empty in the response.
>
> The PUT request can also run on its own: if `userId` is not set yet, its pre-request script fetches the users first.

## Run (from the project root)

```bash
npm run test:api          # GET then PUT (whole collection)
npm run test:api:get      # only "01 - GET All Users"
npm run test:api:put      # only "02 - PUT Update User by ID"
```

Or with Newman directly:

```bash
npx newman run api-tests/JSONPlaceholder-Users.postman_collection.json \
  -e api-tests/JSONPlaceholder.postman_environment.json \
  -r cli,htmlextra,allure \
  --reporter-htmlextra-export api-tests/reports/api-report.html \
  --reporter-allure-resultsDir api-tests/allure-results
npx allure generate api-tests/allure-results --clean -o api-tests/reports/allure-report
```

Open the reports:

```bash
npm run report:api:html:open     # HTML report
npm run report:api:allure:open   # Allure report
```
