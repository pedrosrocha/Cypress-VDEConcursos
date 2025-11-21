class LoginPage {
    acessarPagina() {
        //página inicial da aplicação
        cy.visit('https://betaconcursos.metodovde.com.br/');
    }

    preencherCredenciais(usuario, senha) {
        //Preenche os dados de login
        cy.get('input.pl-3').click();
        cy.get('input.pl-3').first().type(usuario);
        cy.get('input.pl-3').click();
        cy.get('button.w-full').click();
        cy.get('input.pl-3').click();
        cy.get('input[placeholder="••••••••"]').type(senha, { log: true });

    }

    submeterLogin() {
        //click no para executar o login
        cy.contains('button', 'Entrar').click();
    }

    validarLoginSucesso() {
        //verifica se página já carregou
        cy.url().should('not.include', 'login');
        cy.get('body').should('be.visible');
    }
}

export default new LoginPage();