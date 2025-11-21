import loginPage from '../support/pages/LoginPage';

describe("Validação do download de materiais", () => {
    it(`Deve fazer o downlaod do material`, () => {
        loginPage.acessarPagina();
        loginPage.preencherCredenciais(Cypress.env("user_name"), Cypress.env("user_password"));
        loginPage.submeterLogin();
        loginPage.validarLoginSucesso();

        cy.get('.sidebar', { timeout: 10000 }).should('be.visible');


        cy.visit('https://betaconcursos.metodovde.com.br/materiais');
        cy.contains('span', 'Teoria Sistematizada').click();
        cy.contains("Teoria aprofundada na medida certa").should('be.visible');;
        cy.contains('div', 'Constitucional').click();
        cy.contains("Teoria da Constituição").should('be.visible');


        cy.contains('Teoria da Constituição')
            .closest('div')
            .find('input[type="checkbox"]')
            .check();

        cy.intercept('GET', '**/download-files?**').as('bulkDownloadEndpoint');
        cy.contains('span', 'Baixar selecionados').click();



        cy.wait('@bulkDownloadEndpoint').then((interception) => {
            expect(interception.response.statusCode).to.eq(200); //check if the status code is 200 

            expect(interception.request.url).to.include('download-files'); // verifica se a url contém download-files
            expect(interception.request.url).to.include('keys=');
        });




    });

});

