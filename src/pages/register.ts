import { expect, Page } from "playwright/test";
import { topPage } from "./topPage";
export class RegisterPage extends topPage {
    private readonly genderRadioButton;
    private readonly firstnameInput;
    private readonly lastnameInput;
    private readonly emailInput;
    private readonly passwordInput;
    private readonly registerButton;
    // private readonly successMessage;
    private readonly registerPageLabel;

    constructor(page:Page) {
        super(page);
        this.genderRadioButton = page.locator('//input[@id="gender-male"]');
        this.firstnameInput = page.locator('//input[@id="FirstName"]');
        this.lastnameInput = page.locator('//input[@id="LastName"]');
        this.emailInput = page.locator('//input[@id="Email"]');
        this.passwordInput = page.locator('//input[@id="Password"]');
        this.registerButton = page.locator('//div[@class="header-links"]//a[text()="Register"]');
        this.registerPageLabel = page.locator('//input[@name="__RequestVerificationToken"]');
    }
    async navigateToRegister() {
        await this.registerButton.click();
        expect(this.registerPageLabel).toBeVisible();

    }
    async register(firstname:string, email:string, password:string) {
        await this.firstnameInput.fill(firstname);
        await this.emailInput.fill(email);
        await this.passwordInput.fill(password);
        await this.registerButton.click();
    }
    
}
    