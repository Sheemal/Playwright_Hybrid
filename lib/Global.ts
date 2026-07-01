//To provide Test Data & Objects / elements related to whole application

import {Page} from '@playwright/test'

export class Global{
    constructor(public page : Page){
        this.page = page;
    }

    //************************Test Data***********************/

    public url : string = "https://ctcorphyd.com/SureshIT/login.php";
    public username : string = "sureshit";
    public password : string = "sureshit";
    public emp_firstname : string = "Suresh";
    public emp_lastname : string = "IT";
    public emp_searchfor : string = "7384";

    //********************Objects / Elements *************************/
    public textbox_username = "//input[@name='txtUserName']";
    public textbox_password = "//input[@name='txtPassword']";
    public button_login = "//input[@name='Submit']";
    public link_logout = "//a[text()='Logout']";
    public frame_empinfo = "//iframe[@name='rightMenu']";
    public button_add = "//input[@class='plainbtn'][@value='Add']";
    public textbox_emp_fname = "//input[@name='txtEmpFirstName']";
    public textbox_emp_lastname = "//input[@name='txtEmpLastName']";
    public button_save = "//input[@id='btnEdit']";
    public frame_search_emp = "//iframe[@id='rightMenu']";
    public dropdown_searchby = "//select[@id='loc_code']";
    public textbox_search_for = "//input[@id='loc_name']";
    public button_search = "//input[@value='Search']";

}