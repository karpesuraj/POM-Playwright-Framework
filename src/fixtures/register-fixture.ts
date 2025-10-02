import {test as base} from '@playwright/test';
import { RegisterPage } from '../pages/register';

type registerfixture={
    registerpage:RegisterPage;
    launchApp:RegisterPage;

};

export const test=base.extend<registerfixture>({
    registerpage:async({},use)=>{
        const registerpage=new RegisterPage(globalThis.page);
        await registerpage.navigateToRegister();
        await use(registerpage);
    },
    launchApp:async({},use)=>{
        const registerpage=new RegisterPage(globalThis.page);
        await registerpage.launchApp();
        await use(registerpage);
    }
});



