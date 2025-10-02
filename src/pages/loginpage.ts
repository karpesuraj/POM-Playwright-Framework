import { Locator, Page,expect } from 'playwright/test';
import{test} from '../Hooks/hooks'
import { topPage } from './topPage';

export class loginpage extends topPage{

    private readonly username:Locator;
    private readonly password:Locator;
    private readonly loginButton:Locator;
    private readonly productLabel:Locator;


    constructor(page:Page)
    {
        super(page);
       this.username=this.page.locator('//input[@id="user-name"]');
       this.password=this.page.locator('//input[@id="password"]');
       this.loginButton=this.page.locator('//input[@id="login-button"]');
       this.productLabel=this.page.locator('//div[@class="product_label"]');
    }

    async login(username:string,Password:string)
    {
         await this.username.fill(username);
         await this.password.fill(Password);
         await this.loginButton.click();
         expect(this.productLabel).toBeVisible({timeout:5000})
         await this.page.waitForTimeout(5000);
         await test.info().attach('Login Successfully',{body : await this.page.screenshot(),contentType:'image/png'});
    }




}