import { Browser,BrowserContext,Page } from "playwright/test";
import { test as base } from '../fixtures/merge-fixture';
import { readFileSync } from "fs";

declare global {
    var page:Page;
    var testData:any;
    
}
let context:BrowserContext;

base.beforeAll(async({ browser })=>{
    context = await browser.newContext();
    globalThis.page = await context.newPage();
    const file = readFileSync('./src/testData/testData.json', 'utf-8');
    globalThis.testData = JSON.parse(file);
    
});

export const test=base;