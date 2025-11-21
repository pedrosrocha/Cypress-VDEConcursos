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

        cy.intercept('GET', '**/download?**').as('singleDownloadEndpoint');

        cy.contains('Teoria da Constituição')
            .parents('div')
            .first()
            .find('svg.text-\\[\\#473D8F\\]')
            .closest('button')
            .click();


        cy.wait('@singleDownloadEndpoint').then((interception) => {
            cy.log(`Status Code: ${interception.response.statusCode}`);

            expect(interception.response.statusCode).to.eq(200);
        });

    });

});

