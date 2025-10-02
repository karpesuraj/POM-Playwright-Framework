import { test as base}  from '@playwright/test'
import {products} from '../pages/prducts'

type productpage={
    addproducts:products
}

export const test = base.extend<productpage>({
    addproducts:async({},use)=>{
        const productpageobj=new products(globalThis.page);
        await productpageobj.AddToCart();
        await use(productpageobj);
    }
})