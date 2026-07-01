//To provide all re-usable methods / functions related to whole application

import { Global } from "./Global";
export class General extends Global{
    //open application
    async openApplication(){
        await this.page.goto(this.url);
        await this.page.waitForTimeout(3000);
        console.log("Application Opened");
    }

    //Login to Application
    async login(){
        await this.page.locator(this.textbox_username).fill(this.username);
        await this.page.locator(this.textbox_password).fill(this.password);
        await this.page.waitForTimeout(3000);
        await this.page.locator(this.button_login).click();
        console.log("Login Completed");
        await this.page.waitForTimeout(3000);

    }

    //Logout from Application
    async logout(){
        await this.page.locator(this.link_logout).click();
        console.log("Logot Successfully");
    }

    //Add new employee
    async addNewEmployee(){
        const frame = this.page.frameLocator(this.frame_empinfo);
        await frame.locator(this.button_add).click();
        await this.page.waitForTimeout(3000);
        await frame.locator(this.textbox_emp_fname).fill(this.emp_firstname);
        await frame.locator(this.textbox_emp_lastname).fill(this.emp_lastname);
        await frame.locator(this.button_save).click();
        await this.page.waitForTimeout(3000);
        console.log("New Employee Added");
    }

    async searchEmployee(){
        const frame = this.page.frameLocator(this.frame_search_emp);
        await frame.locator(this.dropdown_searchby).selectOption('Emp. ID');
        await this.page.waitForTimeout(3000);
        await frame.locator(this.textbox_search_for).fill(this.emp_searchfor);
        await this.page.waitForTimeout(3000);
        await frame.locator(this.button_search).click();
        await this.page.waitForTimeout(3000);
        console.log("Employee search successfully.");

    }
}