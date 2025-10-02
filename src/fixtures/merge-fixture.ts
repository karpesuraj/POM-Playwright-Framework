import { mergeTests } from "playwright/test";
import { test as loginFixtue } from "../fixtures/login-fixture";
import {test as registerfixture} from '../fixtures/register-fixture';
import {test as productpage} from '../fixtures/prduct-fixture';
// import { products } from "../pages/prducts";
export const test = mergeTests(registerfixture,loginFixtue,productpage);