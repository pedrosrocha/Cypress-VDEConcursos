# VDEconcursos-tests

Este projeto contém testes automatizados de ponta a ponta para o site VDEconcursos, desenvolvidos com o framework Cypress.

## Pré-requisitos

Antes de começar, certifique-se de ter o seguinte instalado em sua máquina:

*   [Node.js](httpss://nodejs.org/en/) (que inclui o npm)

## Instalação

1.  Clone o repositório para sua máquina local:

    ```bash
    git clone https://github.com/seu-usuario/vdeconcursos-tests.git
    ```

2.  Navegue até o diretório do projeto:

    ```bash
    cd vdeconcursos-tests
    ```

3.  Instale as dependências do projeto:

    ```bash
    npm install
    ```

## Configuração

Antes de executar os testes, você precisa configurar suas credenciais de usuário. Crie um arquivo chamado `cypress.env.json` na raiz do projeto e adicione seu nome de usuário e senha da seguinte maneira:

```json
{
  "user_name": "seu-email@exemplo.com",
  "user_password": "sua-senha"
}
```

**Importante:** Não adicione o arquivo `cypress.env.json` ao controle de versão (git) por razões de segurança.

## Executando os testes

Você pode executar os testes Cypress de duas maneiras:

### Modo interativo (Cypress Test Runner)

Para abrir o Cypress Test Runner e executar os testes em um ambiente interativo, use o seguinte comando:

```bash
npx cypress open
```

Isso abrirá a interface do Cypress, onde você pode ver todos os arquivos de teste e executá-los individualmente ou todos de uma vez.

### Modo de linha de comando (headless)

Para executar todos os testes em modo headless (sem a interface gráfica), use o seguinte comando:

```bash
npx cypress run
```

## Testes

Os seguintes testes estão incluídos neste projeto:

*   `Comentarcomunidade.cy.js`: Testa a funcionalidade de adicionar comentários na comunidade.
*   `DownloadMateriaisChecklist.cy.js`: Testa o download de materiais e a funcionalidade de checklist.
*   `likeComunidade.cy.js`: Testa a funcionalidade de curtir posts na comunidade e se essas postagens vão para a lista de "minhs curtidas".
*   `DownloadMateriais.cy.js`: Testa download de um material pelo botão de download.
*   `MyPostComunidade.cy.js`: Testa se os postes criado pelo usuário vão para a lista "minhas postagens".
