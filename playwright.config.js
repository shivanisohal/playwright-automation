// @ts-check
import { defineConfig, devices } from '@playwright/test';


 //all configurations 
const config=({
  testDir: './tests',//tigger test folder
  timeout:40*1000,//40 sec wait 
  expect:{
timeout:40*1000
  },
  reporter:'html',
  use: {
    browserName:'firefox',
    headless :true
    //chromium
    
  },

  
  
});
module.exports=config//now it will export to all project

