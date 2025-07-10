import { test, chromium, Browser, Page } from '@playwright/test';
import { LoginUserPage} from './Pages/Login_User';

(async() =>{
    let browser = chromium.launch ({headless:false});
    let page: Page;


    test.describe('Flow user Automation', () => {
        test('User New', async ({ page }, testInfo) => {
            await test.step('Ingresar a la Url', async () =>{
            await page.goto('https://territoriumqa.edtest.ai');

            await page.getByPlaceholder('Usuario').fill('user_F72410.com');
            await page.getByPlaceholder('Contraseña').fill('abc123');
            await page.getByRole('button', { name: 'Ingresar' }).click();
            }) 

            /*await test.step('Habilitando permisos', async () => {
              page.on('popup', async(popup)=>{
                // Imprime la URL de la ventana emergente
                console.log('Popup URL:', popup.url());

                // Espera a que la ventana emergente cargue
                await popup.waitForLoadState('domcontentloaded');

                // Hacer clic en el botón "Aceptar" en la ventana emergente
                await popup.click('text=Aceptar');

              })          
            }) */

            await test.step('Capturar foto', async () => { 
              await page.getByLabel('Siguiente').click();
              await page.getByLabel('Capturar foto',{ exact: true }).click();            
              //await page.getByLabel('Continuar con el proceso').click();
              //await page.locator('xpath=/html/body/div/div/div/div/div/div[2]/div/div/button').click();
              //await page.getByTestId('snap_capture_photo_1').click();
              
            })          

        })            
    })         

})();

              
    /*await testInfo.attach('Ingresa a la Url', {   //paso para tomar screenShot
      body: await page.screenshot(),
      contentType: 'image/png'
    })*/
    
            /*await test.step('Capturar foto', async () => { 
              //await page.getByLabel('Capturar foto', { exact: true }).click();            
              //await page.getByLabel('Continuar con el proceso').click();
              //await page.locator('xpath=/html/body/div/div/div/div/div/div[2]/div/div/button').click();
              //await page.getByTestId('snap_capture_photo_1').click();
              
            })*/
            
            /*await test.step('Tomar foto documento de identidad', async () => {
              await page.getByLabel('Siguiente').click();
              await page.getByLabel('Capturar foto de ID').click();
              await testInfo.attach('Foto dos', {               
                body: await page.screenshot(),
                contentType:'image/png' 
              })              
              await page.getByLabel('Continuar con el proceso').click();
            })*/

            /*await test.step('Fotografias tomadas', async () => {
              await page.getByLabel('Continuar con el proceso').click(); 
              await testInfo.attach('Fotografias tomadas', {               
                body: await page.screenshot(),
                contentType:'image/png' 
              })                                          
            })*/