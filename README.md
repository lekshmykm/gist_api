# API Automation
Apiautomation script using Playwright in typescript - gist creation , forking, starring , updating-deleting gist , validating schemas and reporting using allure.15 api scenarios including positive and error cases.

# Web Automation
Webautomation script using Playwright in typescript - login-logout using fixtures,page navigation, gist creation ,
using POM and reporting using allure.1 web scenario to login, create gist, page navigations, logout.

**Test Scenarios**
## API
1. List all gist and validate the schema, error scenarios on authorization
2. List a particular gist and and validate the schema, validate rate limiting .
3. Get all forked gist and validate the schema, error to check forking of own gist.
4. Create gist, error to verify if gist body is empty, unauthorization error, missing header error.
5. List all public gists and validate the schema
6. Get starred gists, starring and unstarring a gist and validate the schema.
7. Create and update/edit gist, verify unauthorization and missing headers.
## UI
1. Login using fixtures, create new gist, page navigations and logging out.

**Pre Requisite**
* `node` of version `23.0+` should be installed in the system

**SetUp**
1. cd to `gistautomation_playwright` directory
2. Run `npm install`

**Run Entire tests**
* Run the command `npm test`  - runs the test in headless mode and opens the allure report at the end of the test run

**Improvements for the future**
1. Add more api tests as part of error validations.
2. Add all positive UI scenarios.
3. Add `eslint` for lint fixes and failing lint check for deviation from standards
4. Run in multiple browsers
5. CICD implementation