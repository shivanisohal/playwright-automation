const {test, expect}= require('@playwright/test');


test('First Testcase',async function({browser})
{


const context =await browser.newContext();
const page=await context.newPage();
const usernamee=page.locator('#username');
const submitbtn=page.locator('#signInBtn');
await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
//get title
console.log(await page.title()); 
// await expect(page).toHaveTitle("Google");
// console.log("hiii");
//Type, Fill
await usernamee.fill("shivaniee");

await page.locator('#password').fill("Learning@830$3mK2");

await submitbtn.click();

console.log(await page.locator("[style*='block']").textContent());
//validation
await expect(page.locator("[style*='block']")).toContainText('Incorrect');

await usernamee.fill("");
await usernamee.fill("rahulshettyacademy");
await submitbtn.click();
//console.log(await page.locator(".card-body a").first().textContent());
console.log(await page.locator(".card-body a").nth(0).textContent());
});

