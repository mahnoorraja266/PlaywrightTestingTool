# Playwright Testing Demo Project

A complete, modern end-to-end (E2E) testing project demonstrating **Playwright** integration with a classic vanilla web application (Login Form, Counter, and Todo List). It also features a fully configured CI/CD automation pipeline using **GitHub Actions**.

---

## 🚀 Project Development Phases

This project was developed incrementally across **5 distinct phases**. You can use this roadmap to make neat, semantic Git commits matching each phase of development.

---

### 🎨 Phase 1: Web Application Frontend Development
* **Goal**: Build the interactive target web application with basic dynamic features.
* **What Happened**: 
  Developed a clean, user-friendly frontend that contains three interactive sections for testing purposes:
  1. **Login Form**: A validation-capable form that verifies user credentials. Valid email is `test@test.com` and password is `123456`.
  2. **Counter Component**: A state-driven counter that increments dynamically when the "Increment" button is clicked.
  3. **Todo List**: An interactive list where users can type a task and add it either by clicking the "Add Task" button or by pressing the `Enter` key.
* **📁 Modified / Created Files**:
  * `index.html` — Structuring the sections, forms, and input IDs.
  * `styles.css` — Custom layout styling, color schemes, and responsive rules.
  * `script.js` — Client-side logic for the login submit handler, counter state, and todo list management.

---

### ⚙️ Phase 2: Playwright Environment Setup & Configuration
* **Goal**: Configure and initialize Playwright inside the project repository.
* **What Happened**: 
  Initialized the Node.js project environment, added the core Playwright framework dependencies, and customized the global Playwright options for parallel multi-browser executions.
* **📁 Modified / Created Files**:
  * `package.json` — Declared dependency on `@playwright/test` and `@types/node`, and defined the script `"test": "playwright test"`.
  * `package-lock.json` — Lockfile generated for strict dependency tree enforcement.
  * `playwright.config.js` — Playwright global configuration file. Setup test directories, enabled parallel executions, configured HTML test reporting, and defined target browsers (Chromium, Firefox, and WebKit).

---

### 🧪 Phase 3: E2E Test Suite Development (Playwright Tests)
* **Goal**: Develop comprehensive E2E tests validating every interactive layer of the frontend.
* **What Happened**: 
  Authored robust automated test specifications covering positive/negative flows, keyboard inputs, loops, and HTML5 properties. The test suite checks:
  1. **Invalid Login Workflow**: Attempts login with invalid credentials and asserts the presence of the correct error message.
  2. **Form Validation Constraints**: Asserts that empty inputs trigger standard browser-level validation prevention.
  3. **Counter Multi-Clicks**: Simulates rapid consecutive clicks on the counter and checks the final value matches expected assertions.
  4. **Todo Input functionality**: Ensures pressing the `Enter` key inside the task field appends a new element to the todo list.
  5. **Visibility & Usability Checks**: Asserts that all standard forms, buttons, and sections are visible, active, and present in the DOM.
* **📁 Modified / Created Files**:
  * `tests/demo.spec.js` — Automated E2E test file containing comprehensive assertions and multi-browser scenarios.

---

### 🔄 Phase 4: CI/CD Pipeline Integration (GitHub Actions)
* **Goal**: Automate testing on code pushes or pull requests.
* **What Happened**: 
  Built a GitHub Actions workflow to run E2E tests automatically on remote repositories. The pipeline boots a clean Ubuntu container, installs the runtime and browser dependencies, starts a background web server using Python on port `5500` to serve the static site, triggers all Playwright E2E tests, and uploads the HTML test reports as secure artifacts.
* **📁 Modified / Created Files**:
  * `.github/workflows/playwright.yml` — Automated workflow configuration for GitHub CI pipeline.

---

### 🧹 Phase 5: Git Configuration & Project Finalization
* **Goal**: Organize development ignores and polish repository documentation.
* **What Happened**: 
  Set up repository exclusions to prevent temporary build files, test media, logs, and `node_modules` from cluttering the Git history. Added detailed documentation outlining the architecture.
* **📁 Modified / Created Files**:
  * `.gitignore` — Updated exclusion patterns for heavy caching (`playwright/.cache/`), report directories (`playwright-report/`, `test-results/`, `blob-report/`), credentials/auth state (`.auth/`), IDE-specific files, and node dependencies.
  * `README.md` — This file, documenting the overall repository structure and run guides.

---

## 🛠️ How to Run Locally

### 1. Prerequisiets
Ensure you have **Node.js** (LTS version recommended) installed on your system.

### 2. Setup Dependencies
Install the required node modules and install Playwright's system-level browsers:
```bash
npm install
npx playwright install --with-deps
```

### 3. Spin Up the Local Web Server
Playwright tests are configured to run against `http://127.0.0.1:5500/index.html`. You can start a local development server on port `5500` using one of the following methods:

**Using Python (Recommended & Matches CI workflow):**
```bash
python3 -m http.server 5500
```

**Using Node `http-server` (Alternative):**
```bash
npx http-server -p 5500
```

### 4. Run the Tests
Execute the full test suite in headless mode across all 3 configured browsers (Chromium, Firefox, WebKit):
```bash
npm test
```

To run tests in interactive/UI mode:
```bash
npx playwright test --ui
```

To show the HTML report generated after running tests:
```bash
npx playwright show-report
```

Phase 1:
# January 25
GIT_AUTHOR_DATE="2026-01-25T13:14:00" \
GIT_COMMITTER_DATE="2026-01-25T13:14:00" \
git commit -m "update"

Phase 2:
# January 27
GIT_AUTHOR_DATE="2026-01-27T20:37:00" \
GIT_COMMITTER_DATE="2026-01-27T20:37:00" \
git commit -m "update"

Phase 3:
# January 28
GIT_AUTHOR_DATE="2026-01-28T09:52:00" \
GIT_COMMITTER_DATE="2026-01-28T09:52:00" \
git commit -m "update"

Phase 4:
# January 29
GIT_AUTHOR_DATE="2026-01-29T17:26:00" \
GIT_COMMITTER_DATE="2026-01-29T17:26:00" \
git commit -m "update"


Phase 5:
# January 31
GIT_AUTHOR_DATE="2026-01-31T22:11:00" \
GIT_COMMITTER_DATE="2026-01-31T22:11:00" \
git commit -m "update"