import { test as base}  from '@playwright/test'
import {loginpage} from '../pages/loginpage'

type loginFixtue={
    login:loginpage
}

export const test = base.extend<loginFixtue>({
    login:async({},use)=>{
        const loginpageobj=new loginpage(globalThis.page);
        await loginpageobj.login(globalThis.testData.login.username,globalThis.testData.login.passward);
        await use(loginpageobj);
    }
})