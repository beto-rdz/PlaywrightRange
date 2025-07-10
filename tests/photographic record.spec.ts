import { chromium } from 'playwright';
 
(async () => {
  const browser = await chromium.launch();
  const context = await browser.newContext();
  const page = await context.newPage();

      // Navega a la página que abre la ventana emergente
  await page.goto('https://territoriumqa.edtest.ai');

  await page.getByPlaceholder('Usuario').fill('user_F72410.com');
  await page.getByPlaceholder('Contraseña').fill('abc123');
  await page.getByRole('button', { name: 'Ingresar' }).click();

     // Espera a que aparezca la ventana emergente poup
    const popup = await page.waitForEvent('popup');

      // Localiza el botón dentro de la ventana emergente
    const button = await popup.locator('Permitir');
        
    // Haz clic en el botón
    await button.click();

  })();