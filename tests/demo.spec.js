const { test, expect } = require('@playwright/test');

test('login with invalid credentials', async ({ page }) => {
  await page.goto('http://127.0.0.1:5500/index.html');

  // Wait for page to be fully loaded
  await page.waitForLoadState('networkidle');

  await page.fill('#email-input', 'wrong@test.com');
  await page.fill('#password-input', 'wrongpassword');
  await page.click('#login-button');

  // Wait for the message to appear with longer timeout
  await expect(page.locator('#login-message'))
    .toHaveText('Invalid Credentials', { timeout: 10000 });
});


// login form validation tests

test('login form validation - empty fields', async ({ page }) => {
  await page.goto('http://127.0.0.1:5500/index.html');

  const emailInput = page.locator('#email-input');
  const passwordInput = page.locator('#password-input');
  const loginButton = page.locator('#login-button');

  // Try to submit with empty fields
  await loginButton.click();

  // Check if HTML5 validation prevents submission
  const emailValidation = await emailInput.evaluate((el) => el.validity.valid);
  const passwordValidation = await passwordInput.evaluate((el) => el.validity.valid);

  expect(emailValidation).toBe(false);
  expect(passwordValidation).toBe(false);
});





// increment counter test 

test('counter multiple increments', async ({ page }) => {
  await page.goto('http://127.0.0.1:5500/index.html');

  const counter = page.locator('#counter-value');

  // Verify initial value is 0
  await expect(counter).toHaveText('0');

  // Click increment 5 times
  for (let i = 0; i < 5; i++) {
    await page.click('#increment-button');
  }

  // Verify final value is 5
  await expect(counter).toHaveText('5');
});

// todo enter key functionality test

test('todo enter key functionality', async ({ page }) => {
  await page.goto('http://127.0.0.1:5500/index.html');

  const todoInput = page.locator('#todo-input');
  const taskText = 'Test task with Enter key';

  await todoInput.fill(taskText);
  await todoInput.press('Enter');

  const todoList = page.locator('#todo-list li');
  await expect(todoList.first()).toHaveText(taskText);
});


// page elements visibility and interactability test

test('page elements visibility and interactability', async ({ page }) => {
  await page.goto('http://127.0.0.1:5500/index.html');

  // Verify all sections are visible
  await expect(page.locator('#login-section')).toBeVisible();
  await expect(page.locator('#counter-section')).toBeVisible();
  await expect(page.locator('#todo-section')).toBeVisible();

  // Verify login form elements
  await expect(page.locator('#email-input')).toBeVisible();
  await expect(page.locator('#password-input')).toBeVisible();
  await expect(page.locator('#login-button')).toBeVisible();
  await expect(page.locator('#login-button')).toBeEnabled();

  // Verify counter elements
  await expect(page.locator('#counter-value')).toBeVisible();
  await expect(page.locator('#increment-button')).toBeVisible();
  await expect(page.locator('#increment-button')).toBeEnabled();

  // Verify todo elements
  await expect(page.locator('#todo-input')).toBeVisible();
  await expect(page.locator('#add-task-button')).toBeVisible();
  await expect(page.locator('#add-task-button')).toBeEnabled();
  // Check if todo-list exists in DOM (empty ul is not visible but exists)
  await expect(page.locator('#todo-list')).toBeAttached();
});
