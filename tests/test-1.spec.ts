import { test, Browser, Page, expect } from '@playwright/test';
import { describe } from 'node:test';

(async () =>{
  let browser: Browser;
  let page: Page;

test.describe('Navegación en www.freerangetesters.com', () => {
  
  const secciones = [
    {nombre: 'Cursos', url: '/cursos', tituloesperado: 'Cursos'},
    {nombre: 'Udemy', url: '/udemy', tituloesperado: 'Udemy'},
    {nombre: 'Recursos', url: '/recursos', tituloesperado: 'Recursos'}

  ];
  for(const seccion of secciones){
    test(`validar redireccion a la seccion "${seccion.nombre}"`, async ({ page }) => {
      await test.step('Estando yo en la web principal www.freerangetesters.com', async () => {
        page.goto('https://www.freerangetesters.com');
        await expect(page).toHaveTitle('Free Range Testers');
      });
  
      await test.step(`Cuando hago clic en "${seccion.nombre}"`, async () => {
        page.locator('#page_header').getByRole('link', {name: seccion.nombre, exact:true}).click();
        await page.waitForURL(`**${seccion.url}`);
      });
  
      await test.step(`Soy redirigido a la seccion de titulo "${seccion.tituloesperado}"`, async () =>{
        await expect(page).toHaveTitle(seccion.tituloesperado); 
      });;  
    });
  }
   
})
})();


