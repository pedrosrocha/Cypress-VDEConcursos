import loginPage from '../support/pages/LoginPage';

import comunidadePage from '../support/pages/ComunidadePage';

describe("Adicionar comentario comunidade", () => {
    //possíveis tipos de publicação
    const cenarios = [
        { categoria: 'Edital', texto: `Post sobre Edital ${Date.now()}` },
        { categoria: 'Dicas', texto: `Dica de Estudo ${Date.now()}` },
        { categoria: 'Desabafo', texto: `Desabafo sobre Estudo ${Date.now()}` },
        { categoria: 'Sugestão', texto: `Sugestão de Estudo ${Date.now()}` }
    ];

    beforeEach(() => {
        //antes de executar os cenáios,os logins são executados a partir de dos dados guardado em cypress.env.json
        loginPage.acessarPagina();
        loginPage.preencherCredenciais(Cypress.env("user_name"), Cypress.env("user_password"));
        loginPage.submeterLogin();
        loginPage.validarLoginSucesso();

        cy.get('.sidebar', { timeout: 10000 }).should('be.visible');
    });

    cenarios.forEach((dados) => {
        it(`Deve criar uma publicação na categoria: ${dados.categoria}`, () => {
            //esse cenário criar uma publicação de cada tipo e verifica se ela aparece na tela "geral"
            comunidadePage.visitar(dados.categoria);
            comunidadePage.abrirModalPublicacao();
            comunidadePage.preencherPublicacao(dados.categoria, dados.texto);
            comunidadePage.publicar();

            comunidadePage.visitar('geral');
            comunidadePage.validarPostVisivel(dados.texto);
        });
    });
});
