# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: SanityTestSuite.spec.ts >> Test Suite >> TC003 : Search by EmpID
- Location: tests\SanityTestSuite.spec.ts:23:5

# Error details

```
Error: locator.selectOption: Target page, context or browser has been closed
Call log:
  - waiting for locator('//iframe[@id=\'rightMenu\']').contentFrame().locator('//select[@id=\'loc_code\']')

```

# Test source

```ts
  1  | //To provide all re-usable methods / functions related to whole application
  2  | 
  3  | import { Global } from "./Global";
  4  | export class General extends Global{
  5  |     //open application
  6  |     async openApplication(){
  7  |         await this.page.goto(this.url);
  8  |         await this.page.waitForTimeout(3000);
  9  |         console.log("Application Opened");
  10 |     }
  11 | 
  12 |     //Login to Application
  13 |     async login(){
  14 |         await this.page.locator(this.textbox_username).fill(this.username);
  15 |         await this.page.locator(this.textbox_password).fill(this.password);
  16 |         await this.page.waitForTimeout(3000);
  17 |         await this.page.locator(this.button_login).click();
  18 |         console.log("Login Completed");
  19 |         await this.page.waitForTimeout(3000);
  20 | 
  21 |     }
  22 | 
  23 |     //Logout from Application
  24 |     async logout(){
  25 |         await this.page.locator(this.link_logout).click();
  26 |         console.log("Logot Successfully");
  27 |     }
  28 | 
  29 |     //Add new employee
  30 |     async addNewEmployee(){
  31 |         const frame = this.page.frameLocator(this.frame_empinfo);
  32 |         await frame.locator(this.button_add).click();
  33 |         await this.page.waitForTimeout(3000);
  34 |         await frame.locator(this.textbox_emp_fname).fill(this.emp_firstname);
  35 |         await frame.locator(this.textbox_emp_lastname).fill(this.emp_lastname);
  36 |         await frame.locator(this.button_save).click();
  37 |         await this.page.waitForTimeout(3000);
  38 |         console.log("New Employee Added");
  39 |     }
  40 | 
  41 |     async searchEmployee(){
  42 |         const frame = this.page.frameLocator(this.frame_search_emp);
> 43 |         await frame.locator(this.dropdown_searchby).selectOption('Emp. ID');
     |                                                     ^ Error: locator.selectOption: Target page, context or browser has been closed
  44 |         await this.page.waitForTimeout(3000);
  45 |         await frame.locator(this.textbox_search_for).fill(this.emp_searchfor);
  46 |         await this.page.waitForTimeout(3000);
  47 |         await frame.locator(this.button_search).click();
  48 |         await this.page.waitForTimeout(3000);
  49 |         console.log("Employee search successfully.");
  50 | 
  51 |     }
  52 | }
```