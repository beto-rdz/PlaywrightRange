import { type Locator, type Page } from '@playwright/test';


export class LoginAdminPage{
    readonly page:Page;
    readonly usuario: Locator;
    readonly password: Locator;
    readonly ingresarBoton: Locator;

    constructor(page:Page) {
        this.page = page;
        this.usuario = page.locator('#NombUser');
        this.password = page.locator('#PassCon');
        this.ingresarBoton = page.getByRole('button', { name: 'Ingresar' })
    }

    async loginAdmin(){
        await this.usuario.fill('territoriumqa@admin.com');
        await this.password.fill('Abcd1234');
        await this.ingresarBoton.click();
    }
}