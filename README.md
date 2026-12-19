# Meu Portfólio — Frontend (Angular)

Portfólio pessoal mobile-first desenvolvido com **Angular**, focado em apresentar projetos, conhecimentos técnicos e trajetória com foco em **Java (Spring Boot)** e **Angular**.

Os repositórios exibidos na seção de **Projetos** são consumidos dinamicamente através da API backend em Spring Boot, que faz a integração e o cache com a API do GitHub.

> **Repositório Backend (API):** [JuanBailke/portfolio-api](https://github.com/JuanBailke/portfolio-api)

---

## Tecnologias Utilizadas

- **Angular** (v22.3.0) com Standalone Components
- **TypeScript** & **HTML5**
- **SCSS** com variáveis CSS (`:root`) para suporte a tema Claro/Escuro
- **Angular Signals** & `toSignal` (RxJS Interop) para gerenciamento reativo de estado
- **HttpClient** (`provideHttpClient()`) usando Fetch API nativamente
- **SSR / SSG** configurado com `provideClientHydration()` para performance e hospedagem estática

---

## Funcionalidades e Decisões de Arquitetura

- **Design Mobile-First:** layout responsivo pensado para acesso rápido (inclusive via QR Code no celular).
- **Tema Claro e Escuro:** detecção automática da preferência do navegador (`prefers-color-scheme`) na primeira visita e alternância manual salva no `localStorage`, com proteção `isPlatformBrowser` para SSR/SSG.
- **Header compacto:** botões de alternância de tema e menu suspenso alinhados à direita, integrados à paleta do sistema.
- **Listagem dinâmica de projetos:** consumo do endpoint `/api/projetos` do backend Spring Boot com filtros por categoria (`Todos`, `Java`, `Angular`, `Full Stack`) e tratamento de estados de carregamento e erro.
- **Configuração por ambiente:** uso de `src/environments/environment.ts` (produção) e `src/environments/environment.development.ts` (desenvolvimento) via `fileReplacements` no `angular.json`.

---

## Estrutura Principal

```text
src/
├── app/
│   ├── core/
│   │   └── services/
│   │       ├── github.ts        # Consumo da API backend (/api/projetos)
│   │       └── theme.ts         # Controle de tema Claro/Escuro
│   ├── features/
│   │   ├── home/                # Página inicial
│   │   ├── projetos/            # Lista de projetos e filtros
│   │   └── conhecimentos/       # Habilidades e stack técnica
│   ├── app.config.ts            # Providers (Router, HttpClient, Hydration)
│   ├── app.html / app.scss      # Shell com header, dropdown e footer
│   └── app.routes.ts            # Definição de rotas
├── environments/
│   ├── environment.ts           # URL base de produção
│   └── environment.development.ts # URL base local (http://localhost:8080)
└── styles.scss                  # Variáveis globais de cores e temas
```

## Como Executar Localmente

### Pré-requisitos

 - Node.js e npm instalados
 - Angular CLI (`npm install -g @angular/cli`)
 - Backend [portfolio-api](https://github.com/JuanBailke/portfolio-api) rodando localmente na porta 8080

### Passo a Passo
1. Clone o repositório:
    ```bash
    git clone https://github.com/JuanBailke/meu-portfolio.git
    cd meu-portfolio
    ```

2. Instale as dependências:
    ```bash
    npm install
    ```

3. Verifique a URL da API em `src/environments/environment.development.ts`:
    ```TypeScript
    export const environment = {
    apiBaseUrl: 'http://localhost:8080',
    };
    ```

4. Inicie o servidor de desenvolvimento:
    ```bash
    ng serve
    ```

5. Acesse no navegador: `http://localhost:4200/`
    ### Build de produção
    ```bash
    ng build
    ```
**Os arquivos otimizados serão gerados na pasta `dist/.`**

## Autor

Feito por **Juan Bailke**.

Fique à vontade para usar este projeto como inspiração!