# JOI Frontend

Aplicação frontend da assistente JOI, desenvolvida com Angular. Ela reúne a experiência visual de boas-vindas, configuração da assistente, navegação para a Home e Minha JOI, cadastro de dispositivos infravermelhos e aprendizado de comandos IR.

## Índice

- [Tecnologias e requisitos](#tecnologias-e-requisitos)
- [Executar e validar](#executar-e-validar)
- [Configuração do backend](#configuração-do-backend)
- [Telas e fluxos](#telas-e-fluxos)
- [Integração da JOI](#integração-da-joi)
- [Dispositivos e aprendizado IR](#dispositivos-e-aprendizado-ir)
- [Spotify](#spotify)
- [Estrutura do projeto](#estrutura-do-projeto)
- [Testes](#testes)
- [Build e publicação](#build-e-publicação)
- [Limitações atuais](#limitações-atuais)

## Tecnologias e requisitos

- Angular `^22.3`.
- TypeScript `~6.0`.
- RxJS `~7.8`.
- Tailwind CSS `^4.3`.
- Vitest para testes unitários, executado pelo Angular CLI.
- Node.js e npm compatíveis com as versões do Angular CLI e dependências do projeto.
- Backend Spring acessível pela máquina que executa o navegador para usar as integrações HTTP.

## Executar e validar

Na raiz do repositório, instale as dependências e inicie o servidor de desenvolvimento:

```bash
npm install
npm start
```

Abra `http://localhost:4200/`. O servidor Angular recarrega a aplicação durante o desenvolvimento.

Comandos disponíveis:

| Comando | Descrição |
| --- | --- |
| `npm start` | Inicia o servidor de desenvolvimento Angular. |
| `npm run build` | Gera o build de produção. |
| `npm run watch` | Gera o build de desenvolvimento em modo watch. |
| `npm test -- --watch=false` | Executa os testes uma vez, sem modo watch. |

## Configuração do backend

A URL base e as configurações comuns ficam em [`src/config/ambiente.ts`](src/config/ambiente.ts):

```ts
export const URL_API = 'http://localhost:8080';
export const URL_API_SPOTIFY_CONNECT = `${URL_API}/api/spotify/connect`;
export const NOME_PADRAO_JOI = 'Joi';
```

`localhost` sempre aponta para a própria máquina que está executando o navegador. Se o backend estiver em outro computador, altere `URL_API` para o IP acessível desse computador, por exemplo:

```ts
export const URL_API = 'http://192.168.1.50:8080';
```

Para chamadas entre computadores, ambos precisam estar na rede apropriada; o backend deve aceitar conexões pela interface de rede e a porta `8080` deve estar liberada no firewall. O backend também precisa permitir via CORS a origem exata do frontend. Por exemplo, `http://localhost:4200` e `http://127.0.0.1:4200` são origens diferentes.

## Telas e fluxos

As rotas são definidas em [`src/app.routes.ts`](src/app.routes.ts):

| Rota | Tela e comportamento |
| --- | --- |
| `/` | Boas-vindas e configuração da JOI em três etapas: idioma, personalidade e resumo/criação. |
| `/home` | Hub com atalhos para dispositivos IR, Spotify e Minha JOI. |
| `/dispositivos-ir` | Consulta, cadastro e configuração de comandos de dispositivos IR. |
| `/minha-joi` | Mostra as escolhas atuais e o estado de criação da JOI. |

Rotas desconhecidas redirecionam para `/`.

### Boas-vindas e holograma

A página inicial combina boas-vindas, wizard e holograma. O botão “Começar” rola suavemente até o wizard. O holograma muda de posição e escala conforme a rolagem; o espaço reservado para ele é medido e atualizado quando a janela muda de tamanho. A mensagem holográfica é digitada gradualmente e alterna conforme o usuário avança pela página.

O fundo usa uma composição animada com gradientes, vídeo e imagem de poster. Os arquivos ficam em `public/videos/neva.mp4` e `public/imagens/joi-fundo.png`. As animações principais respeitam a preferência do sistema por movimento reduzido.

### Wizard de configuração

1. **Idioma:** seleciona uma opção em `src/dados/opcoes-idioma.ts`.
2. **Personalidade:** seleciona uma opção em `src/dados/opcoes-personalidade.ts`.
3. **Resumo:** revisa as escolhas e seleciona conexão simulada ou real.

Opções atuais de idioma: `pt-BR`, `en-US` e `es-ES`.

Opções atuais de personalidade:

| Valor enviado | Rótulo | Descrição |
| --- | --- | --- |
| `JOI` | JOI | Voz suave, respostas curtas |
| `JARVIS` | JARVIS | Bem-humorada e informal |
| `CASUAL` | CASUAL | Objetiva e profissional |
| `PROFESSIONAL` | PROFESSIONAL | Formal e objetiva |
| `SARCASTIC` | Sarcástica | Criticamente humorosa |
| `GEEK` | Geek | Técnica e entusiasta |
| `MINIMALIST` | Minimalista | Concisa e direta |

O estado do wizard fica no `AssistenteConfigService`, em memória durante a execução da aplicação. Os controles de etapa impedem avançar além do resumo ou voltar antes da primeira etapa.

## Integração da JOI

O serviço HTTP está em [`src/services/joi-api.ts`](src/services/joi-api.ts). O payload de criação é montado pelo `AssistenteConfigService` e usa o nome padrão `Joi`:

```http
POST /api/v1/JOI
Content-Type: application/json
```

```json
{
  "name": "Joi",
  "language": "pt-BR",
  "personality": "JOI"
}
```

No modo **Simular conexão**, o frontend aguarda aproximadamente 800 ms e conclui a demonstração sem chamar o backend. No modo **Tentar conexão real**, envia o POST e apresenta sucesso ou erro. Após sucesso, o usuário pode seguir para `/home`.

## Dispositivos e aprendizado IR

O fluxo está dividido entre a tela [`dispositivos-ir.component.ts`](src/components/dispositivos-ir/dispositivos-ir.component.ts), o estado e polling em [`dispositivos-ir.ts`](src/services/dispositivos-ir.ts), os contratos em [`dispositivo-ir.ts`](src/modelos/dispositivo-ir.ts) e as chamadas HTTP em [`joi-api.ts`](src/services/joi-api.ts).

### Tipos de dispositivo

| Tipo na interface | `deviceType` enviado |
| --- | --- |
| Ar-condicionado | `AC` |
| Televisão | `TV` |
| Ventilador | `VT` |

### Listar e cadastrar dispositivos

Ao abrir `/dispositivos-ir`, o frontend consulta os dispositivos cadastrados. Também repete a consulta após um cadastro bem-sucedido:

```http
GET /api/v1/devices/1
```

O cadastro envia o nome informado e o tipo selecionado:

```http
POST /api/v1/devices/1
Content-Type: application/json
```

```json
{
  "name": "TV da sala",
  "deviceType": "TV",
  "connectionType": "IR",
  "mqttTopic": null
}
```

A resposta contém `id`, `name`, `deviceType`, `connectionType`, `mqttTopic` e `joiId`. O `id` do dispositivo é usado na rota de aprendizado dos comandos. **O segmento `/1` identifica a JOI e está fixo no frontend atualmente.**

### Ações disponíveis

Cada ação é aprendida separadamente.

| Dispositivo | `action` | Rótulo na interface |
| --- | --- | --- |
| Ar-condicionado | `turn_on` | Ligar |
| Ar-condicionado | `turn_off` | Desligar |
| Ar-condicionado | `temperature_up` | Aumentar temperatura |
| Ar-condicionado | `temperature_down` | Diminuir temperatura |
| Televisão | `turn_on` | Ligar |
| Televisão | `turn_off` | Desligar |
| Televisão | `volume_up` | Aumentar volume |
| Televisão | `volume_down` | Diminuir volume |
| Ventilador | `turn_on` | Ligar |
| Ventilador | `turn_off` | Desligar |
| Ventilador | `fan_speed_up` | Aumentar velocidade |
| Ventilador | `fan_speed_down` | Diminuir velocidade |

### Solicitar e acompanhar aprendizado

Ao selecionar uma ação, o frontend envia o `id` retornado para o dispositivo:

```http
POST /api/v1/devices/{deviceId}/ir-learning
Content-Type: application/json
```

```json
{
  "action": "turn_on"
}
```

A resposta inclui um `sessionId`. Enquanto o status for `PENDING` ou `LISTENING`, o frontend consulta a sessão a cada 2 segundos:

```http
GET /api/v1/ir-learning/{sessionId}
```

| Status | Comportamento |
| --- | --- |
| `PENDING` | Mantém a sessão em acompanhamento. |
| `LISTENING` | Mantém a sessão em acompanhamento e orienta a apontar o controle para o receptor. |
| `COMPLETED` | Marca o comando como aprendido e encerra o polling. |
| `FAILED` | Encerra sem concluir e permite tentar novamente. |
| `CANCELLED` | Encerra sem concluir e permite tentar novamente. |
| `EXPIRED` | Encerra sem concluir e permite tentar novamente. |

O `sessionId`, status e mensagem atual da sessão ficam no estado compartilhado do serviço. Um dispositivo não pode iniciar outro aprendizado enquanto já tiver um polling ativo. O comando só entra na lista de concluídos quando a resposta chega com `COMPLETED`.

## Spotify

O cartão Spotify na Home abre `URL_API_SPOTIFY_CONNECT` em uma nova aba. Essa URL é derivada de `URL_API` e aponta para `/api/spotify/connect`; o backend é responsável pelo fluxo OAuth.

## Estrutura do projeto

```text
src/
├── app/                    Componente raiz e testes do app
├── components/
│   ├── inicio/             Composição da página inicial
│   ├── secao-boas-vindas/  Boas-vindas e início do wizard
│   ├── assistente-config/ Wizard e navegação entre etapas
│   ├── etapa-idioma/      Seleção de idioma
│   ├── etapa-personalidade/ Seleção de personalidade
│   ├── etapa-resumo/      Resumo e criação da JOI
│   ├── home/              Hub de funcionalidades
│   ├── dispositivos-ir/   Cadastro e aprendizado dos dispositivos
│   ├── minha-joi/         Resumo das configurações da assistente
│   ├── holograma-joi/     Posicionamento e movimento do holograma
│   ├── holograma-figura/  Figura, animações e texto holográfico
│   ├── fundo-neblina/     Fundo animado global
│   ├── cabecalho-etapa/   Título reutilizável de etapa
│   ├── cartao-opcao/      Cartão reutilizável de seleção
│   └── botao-neon/        Botão reutilizável
├── config/                 URL da API e configurações
├── dados/                  Opções do wizard e partículas do holograma
├── modelos/                DTOs e tipos de domínio
└── services/               API HTTP, estado do wizard, IR, scroll e holograma
```

### Ponto de entrada e estado

- `src/main.ts` inicializa a aplicação.
- `src/app.config.ts` registra o roteador e `HttpClient`.
- `src/app.routes.ts` declara as rotas.
- `src/app/app.ts` e `src/app/app.html` compõem o fundo global e o `RouterOutlet`.
- Os serviços de configuração e dispositivos usam signals Angular para compartilhar estado entre componentes.

### Tema e recursos estáticos

`src/styles.css` importa Tailwind CSS, define as cores, fontes e animações globais. `src/index.html` define o idioma `pt-BR` e carrega fontes do Google Fonts. Recursos servidos diretamente ficam em `public/`: favicon, imagem de fundo e vídeo de fundo.

## Testes

Os testes ficam junto dos arquivos de implementação:

- `src/app/app.spec.ts`: componente raiz.
- `src/components/cabecalho-etapa/cabecalho-etapa.spec.ts`: cabeçalho de etapa.
- `src/components/holograma-figura/holograma-figura.spec.ts`: mensagem holográfica.
- `src/services/assistente-config.spec.ts`: simulação e falha da criação da JOI.
- `src/services/dispositivos-ir.spec.ts`: tipos, cadastro e estados de aprendizado/polling.
- `src/services/joi-api.spec.ts`: métodos, payloads e endpoints HTTP.

Execute tudo com `npm test -- --watch=false`. Não há script de testes end-to-end configurado no `package.json`.

## Build e publicação

`npm run build` gera o build de produção em `dist/frontend-joi/browser`. O [`vercel.json`](vercel.json) define esse diretório como saída e redireciona as rotas da aplicação para `index.html`, permitindo acesso direto às rotas Angular.

## Limitações atuais

- A criação da JOI não guarda o `id` retornado pelo backend; o endpoint de dispositivos usa a JOI `1` fixa.
- A sessão IR e a lista de comandos concluídos ficam em memória no frontend. Ao recarregar a aplicação, os dispositivos voltam a ser buscados no backend, mas o frontend não consulta sessões antigas nem reconstrói o estado dos comandos aprendidos.
- O cartão Spotify inicia a navegação para o endpoint do backend; o restante do OAuth depende dessa integração.
- Os testes cobrem o frontend e as requisições HTTP simuladas; uma validação real também exige o backend acessível e configurado com CORS.
