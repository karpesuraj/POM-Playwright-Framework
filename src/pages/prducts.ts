import { expect, Locator, Page } from 'playwright/test';
import{test} from '../Hooks/hooks'
import { topPage } from './topPage';

export class products extends topPage{

    // private readonly ProductSauceLabsBackpack:Locator;
    // private readonly ProductSauceLabsBikeLight:Locator;
    private readonly checkoutButton:Locator;
    private readonly cartLabel:Locator;
    

    constructor(page:Page)
    {
        super(page);
        // this.ProductSauceLabsBackpack=this.page.locator();
        // this.ProductSauceLabsBikeLight=this.page.locator("//div[@class='inventory_item']//div[text()='Sauce Labs Bike Light']/parent::a/parent::div/following-sibling::div//button[text()='ADD TO CART']");
        this.checkoutButton=this.page.locator("//div[@id='shopping_cart_container']");
        this.cartLabel=this.page.locator("//div[@class='subheader' and text()='Your Cart']");
    }


   selectItem(item:string):string
   {
        return `//div[@class='inventory_item']//div[text()='${item}']/parent::a/parent::div/following-sibling::div//button[text()='ADD TO CART']`
   }

    async AddToCart()
    {
        console.log(globalThis.testData.login.item);
       await page.locator(this.selectItem(globalThis.testData.login.item)).click();
       await page.locator(this.selectItem(globalThis.testData.login.item1)).click();
       await this.checkoutButton.click();
       expect(this.cartLabel).toBeVisible({timeout:5000});
    }


    async VerifyCart()
    {
        expect(this.cartLabel).toBeVisible({timeout:5000});
        
    }
}