# JOI Frontend

Frontend Angular da configuração visual do assistente JOI. A aplicação apresenta uma página de boas-vindas e um wizard com idioma, personalidade e resumo antes do envio ao backend.

## Estrutura principal

- `src/main.ts`: ponto de entrada da aplicação.
- `src/app/`: componente raiz e sua interface.
- `src/components/`: componentes visuais e etapas do wizard.
- `src/services/`: estado da configuração, rolagem, posição do holograma e comunicação HTTP.
- `src/dados/`: opções exibidas pela interface.
- `src/modelos/`: contratos TypeScript utilizados pelo frontend.
- `src/config/`: configurações de ambiente e nome padrão da JOI.

## Fluxos atuais

- Na etapa de resumo, é possível simular a criação da JOI ou tentar enviar os dados ao backend. A simulação é a opção padrão e não faz uma chamada HTTP.
- Após a criação da JOI, o fluxo segue para `/home`, que oferece acesso aos dispositivos IR, ao Spotify e ao resumo em `/minha-joi`. O botão de criação fica desabilitado após o sucesso; o navegador pode retornar à tela de configuração com o resultado preservado enquanto a aplicação estiver aberta.
- O cadastro de dispositivos IR está disponível em `/dispositivos-ir`. O cadastro do aparelho e a leitura dos comandos são demonstrações locais em memória; ainda não há comunicação com a ESP32.
- A criação real da JOI usa `POST /api/v1/JOI` em `src/services/joi-api.ts`. Os pontos de integração para as futuras rotas de dispositivos e códigos IR estão comentados em `src/services/dispositivos-ir.ts`.
- O botão do Spotify redireciona para `URL_API_SPOTIFY_CONNECT`, definido em `src/config/ambiente.ts`, esperando que o backend inicie o fluxo OAuth. A rota ainda precisa ser implementada no backend.

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Vitest](https://vitest.dev/) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
