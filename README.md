# Agenda Online — Gerenciamento de Contatos

Aplicação web Full Stack para cadastro e gerenciamento seguro de contatos, desenvolvida com **Node.js, Express, EJS e MongoDB Atlas**, com autenticação por sessão, proteção CSRF, empacotamento com Webpack e deploy em servidor Linux na **Microsoft Azure**.

- **Aplicação em produção:** [https://agenda.magnovgomes.me](https://agenda.magnovgomes.me)
- **Repositório GitHub:** [github.com/udemy-web-fullstack/ProjAgenda-MV-Linux](https://github.com/udemy-web-fullstack/ProjAgenda-MV-Linux)
- **Hospedagem:** Microsoft Azure (Ubuntu + Nginx + PM2 + SSL)

## Objetivo do projeto

Disponibilizar uma aplicação web completa, segura e responsiva para organização pessoal de contatos, aplicando arquitetura MVC no back-end, isolamento de dados por usuário autenticado, boas práticas de segurança HTTP e fluxo completo de implantação em ambiente Linux de produção.

## Tecnologias utilizadas

- **Back-end:** Node.js e Express
- **Banco de dados:** MongoDB Atlas e Mongoose
- **Front-end:** JavaScript (ES6+), EJS, HTML5 e CSS3
- **Estilização:** Bootstrap
- **Empacotamento:** Webpack e Babel
- **Autenticação:** bcryptjs
- **Gerenciamento de sessões:** Express Session e Connect Mongo
- **Segurança:** Helmet, `csrf-sync` e validação de dados (`validator`)
- **Infraestrutura e deploy:** Linux (Ubuntu), Nginx, PM2, Certbot (Let's Encrypt) e Microsoft Azure

## Estrutura do projeto

```text
├── frontend/              # Arquivos fonte do front-end (JS/CSS empacotados pelo Webpack)
├── public/                # Arquivos estáticos e bundle gerado pelo Webpack
├── src/
│   ├── controllers/       # Controladores (Home, Login e Contato)
│   ├── middlewares/       # Middlewares globais, CSRF e controle de acesso
│   ├── models/            # Schemas e regras de negócio do Mongoose (Login e Contato)
│   └── views/             # Templates EJS e componentes parciais (includes)
├── routes.js              # Definição das rotas da aplicação
├── server.js              # Configuração do Express, sessão, Helmet e conexão com MongoDB
└── webpack.config.js      # Configuração de bundle do front-end
```

## Funcionalidades

- Cadastro e autenticação de usuários com validação de formulário.
- Criptografia de senhas com `bcryptjs` e persistência de sessão no MongoDB (`connect-mongo`).
- Cadastro, listagem, edição e exclusão de contatos com confirmação.
- Isolamento de dados: cada usuário visualiza e gerencia apenas os seus próprios contatos.
- Proteção de rotas privadas via middleware de autenticação.
- Proteção contra ataques CSRF em todos os formulários.

## Segurança e auditoria de dependências

Foram implementadas melhorias estruturais e de segurança além da versão inicial:

- Senhas armazenadas com hash (`bcryptjs`).
- Regeneração do ID de sessão após autenticação.
- Cookies de sessão configurados com flags de segurança (`HttpOnly` e controle de expiração).
- Controle de propriedade nos registros antes de permitir edição ou exclusão.
- Proteção CSRF moderna utilizando `csrf-sync` em substituição ao pacote descontinuado `csurf`.
- Cabeçalhos HTTP de segurança e Content Security Policy (CSP) configurados via `Helmet`.

### Auditoria de dependências (`npm audit`)

- Remoção de pacotes obsoletos ou vulneráveis.
- Substituição do `csurf` por `csrf-sync`.
- Substituição do `nodemon` pelo recurso nativo `node --watch`.
- Remoção do `@babel/cli`, mantendo o Babel integrado diretamente ao Webpack.
- Resultado da auditoria: **0 vulnerabilidades encontradas**.

## Configuração e execução

### Pré-requisitos

- Node.js
- npm
- Conta no MongoDB Atlas (ou instância local do MongoDB)

### 1. Clonar o repositório

```bash
git clone [https://github.com/udemy-web-fullstack/ProjAgenda-MV-Linux.git](https://github.com/udemy-web-fullstack/ProjAgenda-MV-Linux.git)
```

### 2. Acessar a pasta do projeto

```bash
cd ProjAgenda-MV-Linux
```

### 3. Instalar as dependências

```bash
npm install
```

### 4. Configurar as variáveis de ambiente

Crie um arquivo `.env` na raiz do projeto:

```env
CONNECTIONSTRING=sua_string_de_conexao_mongodb
SESSION_SECRET=sua_chave_secreta_de_sessao
PORT=3000
```

### 5. Gerar o bundle do front-end e iniciar a aplicação

Para gerar os arquivos estáticos com Webpack:

```bash
npm run build
```

Para iniciar o servidor:

```bash
npm start
```

A aplicação estará disponível em `http://localhost:3000`.

## Hospedagem e ambiente de produção

A aplicação está hospedada em uma máquina virtual Ubuntu na **Microsoft Azure**, estruturada com:

- **Nginx** configurado como proxy reverso.
- **Certbot / Let's Encrypt** para certificado SSL/HTTPS (`https://agenda.magnovgomes.me`).
- **PM2** para gerenciamento e reinicialização automática do processo Node.js.
- **MongoDB Atlas** como banco de dados em nuvem.

## Autor

**Claudemagno Vargas Gomes (Magno)**

- **Portfólio:** [magnovgomes.me](https://magnovgomes.me)
- **GitHub:** [github.com/magnovgomes74](https://github.com/magnovgomes74)
- **LinkedIn:** [linkedin.com/in/claudemagno-vargas-gomes](https://www.linkedin.com/in/claudemagno-vargas-gomes)

*Baseado nos estudos de JavaScript e TypeScript (Luiz Otávio Miranda), com evolução arquitetural, auditoria de segurança e implantação em nuvem realizadas como parte da graduação em Ciência da Computação.*
