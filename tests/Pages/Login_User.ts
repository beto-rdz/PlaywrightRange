import { type Locator, type Page } from '@playwright/test';

export class LoginUserPage{
    readonly page: Page;
    readonly usuario: Locator;
    readonly password: Locator;
    readonly ingresarBoton: Locator;
    readonly Forgotpassword: Locator;
    readonly Enteruser:Locator;
    readonly Sendbotton: Locator;
    readonly Closebotton: Locator;

    constructor(page:Page){
        this.page = page;
        this.usuario = page.getByPlaceholder('Usuario');
        this.password = page.getByPlaceholder('Contraseña');
        this.ingresarBoton = page.getByRole('button', { name: 'Ingresar' });
        this.Forgotpassword = page.getByRole('link', { name: '¿Olvidaste tu contraseña?' });
        this.Enteruser = page.getByPlaceholder('Escribe su nombre de usuario');
        this.Sendbotton = page.getByRole('button', { name: 'Enviar' });  
        this.Closebotton = page.getByRole('button', { name: 'Cerrar' });  
    

    }

    async loginUser(){
        await this.usuario.fill('user_F72410.com');  // Usuario sin registro fotografico 
        await this.password.fill('abc123');
        await this.ingresarBoton.click();
        console.log("cambios otra vez")
        
    }

    async Photorecord (){
        
        //getByLabel('Siguiente')   // botón siguiente
        //getByLabel('Capturar foto', { exact: true })  // botón capturar foto
    }



    async recoverPassword(){
        await this.Forgotpassword.click();
        await this.Enteruser.fill('user_F72410.com');
        await this.Sendbotton.click();
        await this.Closebotton.click();

}
}