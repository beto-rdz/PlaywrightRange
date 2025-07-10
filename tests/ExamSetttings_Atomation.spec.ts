import { test, Browser, Page, expect } from '@playwright/test';
import { LoginAdminPage } from './Pages/Login_Admin';
import { ExamSettingsPage } from './Pages/ExamSettings';


(async() =>{
    let browser: Browser;
    let page: Page;

    test.describe('Exam Settings Automation', () => {
        test('Exam Settings', async ({ page }) => {
            await test.step('Ingresar a la Url', async () =>{
              await page.goto('https://territoriumqa.edtest.ai/admin');
            })
            await test.step('Ingresar credenciales de Admin', async () => {
                const loginPage = new LoginAdminPage(page);
                await loginPage.loginAdmin();

            })
            await test.step('Ingresar al módulo de configuración de examen', async () => {
                await page.locator('xpath=/html/body/div[3]/table/tbody/tr/td[1]/div/a[10]/div').click();
                                
            })
            /*await test.step('Seleccionar Departamento/Periodo/Grupo', async () => {
                const ExamPage = new ExamSettingsPage(page);
                await ExamPage.SelectExam();
            })*/
             
           await test.step('Seleccionar departamento', async () => {
                await page.getByRole('combobox').click();
                await page.getByRole('combobox').first().selectOption('territoroumqa2');              
            })
            await test.step('Seleccionar Período', async () => {
                await page.getByRole('combobox').nth(1).click();
                await page.getByRole('combobox').nth(1).selectOption('Territorium');
            })
            await test.step('Seleccionar Grupo', async () => {
                await page.locator('#selectGroup').click();
                await page.locator('#selectGroup').selectOption('Grupo Automatización');
                
            })
            
            await test.step('Agregar Examen', async () => {
                await page.getByRole('link', { name: '+ Agregar' }).click();
                await page.locator('div').filter({ hasText: /^ID ExamenNombre \*Apertura \*Cierre \*$/ }).locator('input').nth(1).fill('ExamTest');
                //await page.locator('xpath=//*[@id="app"]/div/div[2]/div[2]/div/input').fill('Exam Test');
                
            
                //await page.locator('div').filter({ hasText: /^Apertura \*$/ }).locator('input').click();
                //await page.locator('[data-test="Thu Mar 14 2024 00\\:00\\:00 GMT-0500 \\(Colombia Standard Time\\)"]').getByText('14').click();
                //await page.locator('[data-test="select-button"]').click();

                //await page.locator('div').filter({ hasText: /^Cierre \*$/ }).locator('input').click();
                //await page.locator('[data-test="Sun Mar 31 2024 00\\:00\\:00 GMT-0500 \\(Colombia Standard Time\\)"]').getByText('31').click();
                //await page.locator('[data-test="select-button"]').click();
                
                
                //await page.locator('div').filter({ hasText: /^Apertura \*$/ }).locator('input').fill('8/31/2024, 16:00');
                //await page.locator('xpath=/html/body/div[4]/div[3]/div[2]/span[2]').click();
                //await page.locator('[data-test="select-button"]').first().click();
                //await page.locator('div').filter({ hasText: /^Cierre \*$/ }).locator('input').fill('8/31/2025, 23:00');
                //await page.locator('[data-test="select-button"]').nth(1).click();
                //await page.getByLabel('Proctoring *').click();
                //await page.getByLabel('Proctoring *').selectOption('si');

                
                
            }) 
           
          })
          
          
    })
   

})();
