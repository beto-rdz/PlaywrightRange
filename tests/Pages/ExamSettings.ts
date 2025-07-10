import { type Locator, type Page } from '@playwright/test';


export class ExamSettingsPage{
    readonly page:Page;
    readonly ExamModule: Locator;
    readonly Departament: Locator;
    //readonly DepartementeSelect: locator;
    readonly Period: Locator;
    readonly group: Locator;

    constructor(page:Page) {
        this.page = page;
        //this.ExamModule = page.getByRole('link', { name: 'Configuración de exámenes' });
        this.Departament = page.getByRole('combobox'); 
        this.Period = page.getByRole('combobox').nth(1);
        this.group = page.locator('#selectGroup');

    }
    //async configurationExamModule(){
        //this.ExamModule.click();
    //}

    async SelectExam(){
        this.Departament.click();
        this.Departament.first().selectOption('territoroumqa2');
        this.Period.click();
        this.Period.selectOption('Territorium');
        this.group.click();
        this.group.selectOption('Grupo Automatización');

    }
}