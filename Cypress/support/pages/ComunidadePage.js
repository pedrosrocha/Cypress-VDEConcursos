class ComunidadePage {
    visitar(categoria) {
        const categoryParam = encodeURIComponent(categoria.toLowerCase()); //encode a url para caracteres especiais
        const url = `https://betaconcursos.metodovde.com.br/comunidade?categoria=${categoryParam}`;
        cy.visit(url);
    }

    abrirModalPublicacao() {
        cy.get('#adicionar-publicacao-container button.w-fit').click();
    }

    preencherPublicacao(categoria, texto) {
        cy.get('button[role="combobox"]').click();
        cy.get('[role="option"]').contains(categoria).click();

        cy.get('.rich-text-editor').click().type(texto);
    }

    publicar() {
        cy.contains('button', 'Publicar').click();
        cy.contains('button', 'Publicar').should('not.exist');
    }

    validarPostVisivel(texto) {
        cy.contains(texto).should('be.visible');
    }
}

export default new ComunidadePage();