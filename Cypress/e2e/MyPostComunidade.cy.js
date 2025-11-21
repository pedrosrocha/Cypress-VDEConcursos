import loginPage from '../support/pages/LoginPage';

import comunidadePage from '../support/pages/ComunidadePage';

describe("Lista de likes comunidade", () => {
    //possíveis tipos de publicação
    const cenarios = [
        { categoria: 'Dicas', texto: `Minha postagem em dicas ${Date.now()}` }
    ];



    it(`Validação das minhas postagens`, () => {


        loginPage.acessarPagina();
        loginPage.preencherCredenciais(Cypress.env("user_name"), Cypress.env("user_password"));
        loginPage.submeterLogin();
        loginPage.validarLoginSucesso();

        cy.get('.sidebar', { timeout: 10000 }).should('be.visible');

        const categoria = "Dicas"
        const post = `Minha postagem em ${categoria} ${Date.now()}`;
        comunidadePage.visitar(categoria);
        comunidadePage.abrirModalPublicacao();
        comunidadePage.preencherPublicacao(categoria, post);
        comunidadePage.publicar();

        comunidadePage.visitar('geral');


        // 4. Verify on the next page
        cy.visit('https://betaconcursos.metodovde.com.br/comunidade/minhas-perguntas'); //vai para as minhas postagens

        cy.contains(post).should('be.visible'); //verifica se a postagem está visível
    });




});
