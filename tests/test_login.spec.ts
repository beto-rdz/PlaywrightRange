import { test, Browser, Page, expect } from '@playwright/test';

(async() =>{
  let browser: Browser;
  let page: Page;

  test.describe('Navegación Edtest QA produccion', () => {
    test('Navegando a la pagina de administración', async ({ page }) => {
      await test.step('Ingresar a la URL', async () =>{
        await page.goto('https://territoriumqa.edtest.ai/admin');
      })
      await test.step('Click en el botón ingresar', async () => {
        const botonIngresar = page.getByRole('button', { name: 'Ingresar' })
        await botonIngresar.click();
        await expect (page.getByText('Ingresa el Correo y/o')).toBeVisible();
      })    
     
    })

    test('validando campo usuario', async ({ page }) => {
      await test.step('Ingresar a la URL', async () =>{
        await page.goto('https://territoriumqa.edtest.ai/admin');       
      })
      await test.step('Ingresar texto en el campo usuario', async () => {
        await page.locator('#NombUser').fill('territoriumqa@admin.com');  
      })
      await test.step('Dar Click en el botón ingresar', async () => {
        const botonIngresar = page.getByRole('button', { name: 'Ingresar' })
        await botonIngresar.click();
        await expect (page.getByText('Ingresa el Correo y/o')).toBeVisible();    
      })
      
    })

    test('validando campo Contraseña', async ({ page }) => {
      await test.step('Ingresar a la URL', async () =>{
        await page.goto('https://territoriumqa.edtest.ai/admin');       
      })
      await test.step('Ingresar texto Password', async () => {
        await page.locator('#PassCon').fill('Abcd1234');
      })
      await test.step('Dar Click en el botón ingresar', async () => {
        const botonIngresar = page.getByRole('button', { name: 'Ingresar' })
        await botonIngresar.click();
        await expect (page.getByText('Ingresa el Correo y/o')).toBeVisible();    
      })
      
    })
    test('Login Administrador', async ({ page }) => {
      await test.step('Ingresar a la URL', async () =>{
        await page.goto('https://territoriumqa.edtest.ai/admin');       
      })
      await test.step('Ingresar Usuario', async () => {
        await page.locator('#NombUser').fill('territoriumqa@admin.com');  
      })
      await test.step('Ingresar Password', async () => {
        await page.locator('#PassCon').fill('Abcd1234');
      })
      await test.step('Dar Click en el botón ingresar', async () => {
        const botonIngresar = page.getByRole('button', { name: 'Ingresar' })
        await botonIngresar.click();  
      })
      await test.step('Dar click en el modulo de configuración de examenes', async()=>{
       await page.locator('xpath=/html/body/div[3]/table/tbody/tr/td[1]/div/a[10]/div').click();

      })
      
    })

    test('', async ({ page }) => {
      await test.step('Navegando a la pagina de administración', async () =>{
        await page.goto('https://territoriumqa.edtest.ai/admin');       
      })
    })
      })
})();



