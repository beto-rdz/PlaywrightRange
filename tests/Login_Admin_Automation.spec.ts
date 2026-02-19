import { test, Browser, Page, expect, chromium } from '@playwright/test';
import { LoginAdminPage } from './Pages/Login_Admin';

(async() =>{
    let browser = chromium.launch ({headless:false});
    let page: Page;

    test.describe('Login Automation', () => {
        test('Login Administrador', async ({ page }) => {
            await test.step('Ingresar a la Url', async () =>{
              await page.goto('https://territoriumqa.edtest.ai/admin');
            })
            await test.step('Ingresar credenciales de Admin', async () => {
                const loginPage = new LoginAdminPage(page);
                await loginPage.loginAdmin();

            })    
           
          }) 
    })

        test.describe('Login Automation', () => {
        test('Login Administrador', async ({}) => {
            console.log("Esto es la prueba de creación de repositorios tico tiooooo")
    
           
          }) 
    })
   

})();
