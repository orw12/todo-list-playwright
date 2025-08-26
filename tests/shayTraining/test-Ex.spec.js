const { test, expect, chromium } = require('@playwright/test');

test.describe('Examples', () => {
  let browser, context, page;

  const TODO_ITEMS = ['Clean the house', 'Feed cat', 'Do laundry'];

  test.beforeAll(async () => {
    // Browser opens one time only
    browser = await chromium.launch({ channel: 'chrome', slowMo: 1000 });
  });


  test.beforeEach(async () => {
    // Every test has a new context to avoid dependencies between tests
    context = await browser.newContext();
    page = await context.newPage();
    await page.goto('https://demo.playwright.dev/todomvc');


  });

  test.afterEach(async () => {
    await context.close();
  });

  test.afterAll(async () => {
    // Browser closes only once to save time
    await browser.close();
  });




  test.describe('New Todo', () => {
    test('should allow me to add todo items', async () => {

      const newTodo = page.getByPlaceholder('What needs to be done?');
      // const newTodo = page.locator("input[placeholder='What needs to be done?']");

      await newTodo.fill(TODO_ITEMS[0]);
      await newTodo.press('Enter');
      // Make sure the list only has one todo item.
      await expect(page.getByTestId('todo-title')).toHaveText([TODO_ITEMS[0]]);

      // Create 2nd todo.
      await newTodo.fill(TODO_ITEMS[1]);
      await newTodo.press('Enter');

      // Make sure the list now has two todo items.
      await expect(page.getByTestId('todo-title')).toHaveText([TODO_ITEMS[0], TODO_ITEMS[1]]);
      await checkNumberOfTodosInLocalStorage(page, 2);


    });


    test('should clear text input field when an item is added', async () => {

      const newTodo = page.locator("input[placeholder='What needs to be done?']");
      await expect(newTodo).toBeVisible();
      await newTodo.fill(TODO_ITEMS[2]);
      await newTodo.press('Enter');
      await expect(newTodo).toBeEmpty();
      await checkNumberOfTodosInLocalStorage(page, 1);


    });

    test('should append new items to the bottom of the list', async ({ page }) => {
      await createDefaultTodos(page);
      const todoCount = page.getByTestId("todo-count");

      await expect(page.getByText('3 items left')).toBeVisible();
      await expect(todoCount).toHaveText('3 items left');
      await expect(todoCount).toContainText('3');
      await expect(todoCount).toHaveText(/3/);

      await expect(page.getByTestId('todo-title')).toHaveText(TODO_ITEMS);
      await checkNumberOfTodosInLocalStorage(page, 3);
    });
  });






  test.describe('Mark all as completed', () => {
    test.beforeEach(async ({ page }) => {
      // implement
    });

    test.afterEach(async ({ page }) => {
      // implement
    });

    test('should allow me to mark all items as completed', async ({ page }) => {
      // implement
    });

    test('should allow me to clear the complete state of all items', async ({ page }) => {
      // implement
    });

    test('complete all checkbox should update state when items are completed / cleared', async ({ page }) => {
      // implement
    });
  });

  test.describe('Item', () => {
    test('should allow me to mark items as complete', async ({ page }) => {
      // implement
    });

    test('should allow me to un-mark items as complete', async ({ page }) => {
      // implement
    });

    test('should allow me to edit an item', async ({ page }) => {
      // implement
    });
  });

  test.describe('Editing', () => {
    test.beforeEach(async ({ page }) => {
      // implement
    });

    test('should hide other controls when editing', async ({ page }) => {
      // implement
    });

    test('should save edits on blur', async ({ page }) => {
      // implement
    });

    test('should trim entered text', async ({ page }) => {
      // implement
    });

    test('should remove the item if an empty text string was entered', async ({ page }) => {
      // implement
    });

    test('should cancel edits on escape', async ({ page }) => {
      // implement
    });
  });

  test.describe('Counter', () => {
    test('should display the current number of todo items', async ({ page }) => {
      // implement
    });
  });

  test.describe('Clear completed button', () => {
    test.beforeEach(async ({ page }) => {
      // implement
    });

    test('should display the correct text', async ({ page }) => {
      // implement
    });

    test('should remove completed items when clicked', async ({ page }) => {
      // implement
    });

    test('should be hidden when there are no items that are completed', async ({ page }) => {
      // implement
    });
  });

  test.describe('Persistence', () => {
    test('should persist its data', async ({ page }) => {
      // implement
    });
  });

  test.describe('Routing', () => {
    test.beforeEach(async ({ page }) => {
      // implement
    });

    test('should allow me to display active items', async ({ page }) => {
      // implement
    });

    test('should respect the back button', async ({ page }) => {
      // implement
    });

    test('should allow me to display completed items', async ({ page }) => {
      // implement
    });

    test('should allow me to display all items', async ({ page }) => {
      // implement
    });

    test('should highlight the currently applied filter', async ({ page }) => {
      // implement
    });
  });

  // Utility functions
  async function createDefaultTodos(page) {
    const newTodo = await page.getByPlaceholder('What needs to be done?');

    for (const item of TODO_ITEMS) {
      const newTodo = page.locator("input[placeholder='What needs to be done?']");
      await newTodo.fill(item);
      await newTodo.press('Enter');
    }
  }

  async function checkNumberOfTodosInLocalStorage(page, expected) {
    return await page.waitForFunction((e) => {
      return JSON.parse(localStorage['react-todos']).length === e;
    }, expected);
  }

  async function checkNumberOfCompletedTodosInLocalStorage(page, expected) {
    return await page.waitForFunction((e) => {
      return JSON.parse(localStorage['react-todos']).filter((todo) => todo.completed).length === e;
    }, expected);
  }

  async function checkTodosInLocalStorage(page, title) {
    return await page.waitForFunction((t) => {
      return JSON.parse(localStorage['react-todos'])
        .map((todo) => todo.title)
        .includes(t);
    }, title);
  }
});


