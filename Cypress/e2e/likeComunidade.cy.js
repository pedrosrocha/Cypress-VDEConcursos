import loginPage from '../support/pages/LoginPage';

import comunidadePage from '../support/pages/ComunidadePage';

describe("Lista de likes comunidade", () => {
    //possíveis tipos de publicação
    const cenarios = [
        { categoria: 'Edital', texto: `Post sobre Edital ${Date.now()}` }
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
        it(`Verifica se a urtida está salva na lista: ${dados.categoria}`, () => {
            comunidadePage.visitar(dados.categoria);
            comunidadePage.abrirModalPublicacao();
            comunidadePage.preencherPublicacao(dados.categoria, dados.texto);
            comunidadePage.publicar();

            comunidadePage.visitar('geral');

            cy.get('.lucide.lucide-heart.text-gray-400')
                .first()
                .closest('div.bg-white')
                .as('myPostCard');       //salva o container

            cy.get('@myPostCard')
                .find('span.leading-snug')
                .invoke('text')
                .as('savedPostText');    // salva o texto


            cy.get('@myPostCard')
                .find('.lucide.lucide-heart')
                .closest('button')
                .click();  //clica na curtida

            // 4. Verify on the next page
            cy.visit('https://betaconcursos.metodovde.com.br/comunidade/perguntas-favoritas'); //vai para as curtidas

            cy.get('@savedPostText').then((text) => {
                cy.log('Checking for: ' + text);
                cy.contains(text).should('be.visible');
            }); //vê se o post curtido está na lista

        });
    });



});
