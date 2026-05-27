# API Raízes do Nordeste

API RESTful desenvolvida como projeto final acadêmico para gerenciamento de usuários, pedidos e pagamentos da rede fictícia Raízes do Nordeste.

O projeto utiliza Node.js, Express, Prisma ORM e SQLite, aplicando conceitos de autenticação, autorização, relacionamento entre entidades e documentação de APIs.

O desenvolvimento foi realizado com direcionamento aplicado à prática dos conceitos estudados durante a disciplina, priorizando organização, segurança, documentação e funcionamento completo do fluxo principal da API.

Os testes da API foram realizados utilizando a extensão Thunder Client integrada ao Visual Studio Code, conforme evidências organizadas nas pastas do projeto.

---

# Tecnologias Utilizadas

- Node.js
- Express
- Prisma ORM
- SQLite
- JWT (JSON Web Token)
- bcrypt
- Swagger / OpenAPI
- Thunder Client

---

# Funcionalidades Implementadas

## Usuários

- Cadastro de usuários
- Login autenticado
- Listagem de usuários
- Exclusão de usuários
- Criptografia de senha com bcrypt

## Pedidos

- Cadastro de pedidos
- Listagem de pedidos
- Atualização de status
- Exclusão de pedidos
- Controle de canal do pedido
- Relacionamento com usuários

## Pagamentos

- Pagamento mock
- Pagamento aprovado
- Pagamento recusado
- Relacionamento entre pedidos e pagamentos

---

# Segurança

O projeto utiliza mecanismos de segurança para proteção das rotas e dados dos usuários.

Implementações realizadas:

- Criptografia de senha com bcrypt
- Autenticação JWT
- Middleware de autenticação
- Controle de acesso por perfil (role)
- Proteção de rotas privadas
- Remoção de senha das respostas JSON

---

# Controle de Permissões

O sistema possui controle de acesso por perfil de usuário.

Perfis implementados:

| Perfil | Permissões |
|---|---|
| cliente | Criar e visualizar pedidos |
| admin | Atualizar e excluir pedidos |

---

# Banco de Dados

O banco de dados foi desenvolvido utilizando Prisma ORM e SQLite.

Relacionamentos implementados:

- Usuário → Pedidos
- Pedido → Pagamentos

---

# Documentação Swagger

A API possui documentação utilizando Swagger/OpenAPI.

Acesso:

```bash
http://localhost:3000/api-docs