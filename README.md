# Agenda 2026

Aplicação web de gerenciamento de contatos, desenvolvida durante o curso de JavaScript e TypeScript de Luiz Otávio Miranda, com melhorias e atualizações realizadas posteriormente como parte dos estudos de Ciência da Computação.

## Status do projeto

**Concluído e hospedado**, com melhorias contínuas no código e na segurança.

Projeto originalmente desenvolvido durante o curso e posteriormente atualizado, modernizado e migrado para infraestrutura própria na Microsoft Azure.

## Tecnologias utilizadas

- **Backend:** Node.js e Express
- **Banco de dados:** MongoDB Atlas e Mongoose
- **Frontend:** JavaScript, EJS, HTML5 e CSS3
- **Estilização:** Bootstrap
- **Empacotamento:** Webpack e Babel
- **Autenticação:** bcryptjs
- **Gerenciamento de sessões:** Express Session e Connect Mongo
- **Segurança:** Helmet, proteção CSRF e validação de dados
- **Servidor web:** Nginx
- **Gerenciador de processos:** PM2
- **Infraestrutura:** Microsoft Azure
- **HTTPS:** Certbot / Let's Encrypt

## Funcionalidades

- Cadastro e autenticação de usuários.
- Criptografia de senhas com bcryptjs.
- Gerenciamento de sessões de usuários.
- Cadastro de contatos.
- Consulta e edição de contatos.
- Exclusão de contatos com confirmação.
- Validação dos dados dos formulários.
- Isolamento dos contatos por usuário autenticado.
- Proteção das rotas privadas.
- Proteção contra requisições CSRF.

## Segurança

Foram implementadas melhorias de segurança, incluindo:

- Senhas armazenadas com hash.
- Regeneração da sessão após autenticação.
- Cookies de sessão com configurações de segurança.
- Controle de acesso aos contatos por proprietário.
- Proteção das operações de edição e exclusão.
- Cabeçalhos de segurança HTTP com Helmet.
- Configuração de Content Security Policy (CSP).

## Hospedagem

Aplicação hospedada em servidor Ubuntu na Microsoft Azure, utilizando:

- Nginx como proxy reverso.
- Node.js e Express para execução da aplicação.
- PM2 para gerenciamento do processo.
- MongoDB Atlas como banco de dados.
- Certbot para configuração do HTTPS.

## Acesso ao projeto

**Aplicação online:** https://agenda.magnovgomes.me/

## Autor

Desenvolvido por **Magno Vargas Gomes**, como parte dos estudos e projetos práticos em Desenvolvimento de Software e Ciência da Computação.

Projeto baseado nos conhecimentos adquiridos no curso de JavaScript e TypeScript de Luiz Otávio Miranda, com implementação de melhorias próprias.
