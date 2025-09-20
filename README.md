
# 🛒 BEWEAR | Bootcamp Ecommerce | FSC

O **Bootcamp Ecommerce** foi realizado entre **03 e 11 de agosto de 2025**, no qual foi desenvolvido um **projeto completo de e-commerce**.  

Durante o evento:  
- Construímos uma aplicação full stack com **React, Next.js, Node.js e TypeScript**.  
- Integramos **Stripe** para pagamentos online.  
- Implementamos **autenticação com Google**.  
- Utilizamos **Shadcn UI** para a interface moderna e reutilizável.  
- Modelamos banco de dados com **Drizzle ORM**.  
- Exploramos **Server Components, Client Components, useState, hooks**.  
- Criamos **hooks customizados** e aplicamos o **método agente do Cursor**.  
- Aplicamos **Inteligência Artificial no desenvolvimento**, otimizando produtividade.  

![preview](.github/cover.png)





## 🚀 Tecnologias Utilizadas
 
  ![React](https://img.shields.io/badge/React-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![Next.js](https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-43853D?style=for-the-badge&logo=node.js&logoColor=white)
![Stripe](https://img.shields.io/badge/Stripe-626CD9?style=for-the-badge&logo=stripe&logoColor=white)
![Drizzle ORM](https://img.shields.io/badge/Drizzle%20ORM-2D3748?style=for-the-badge&logo=drizzle&logoColor=white)
![Shadcn UI](https://img.shields.io/badge/Shadcn_UI-000000?style=for-the-badge&logo=shadcnui&logoColor=white)
![Google Auth](https://img.shields.io/badge/Google%20Auth-EA4335?style=for-the-badge&logo=google&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white)

---


## 📂 Estrutura do Projeto

```bash
.
├── drizzle/              # Configurações e migrações do banco de dados
├── public/               # Arquivos estáticos (imagens, ícones, etc.)
├── src/                  
│   ├── app/              # Rotas e páginas da aplicação (Next.js App Router)
│   ├── components/       # Componentes reutilizáveis (UI com Shadcn)
│   ├── hooks/            # Hooks customizados
│   ├── lib/              # Funções utilitárias e integração com serviços
│   ├── server/           # Lógica server-side e actions
│   └── styles/           # Estilos globais
├── .env                  # Variáveis de ambiente
├── drizzle.config.ts     # Configuração do Drizzle ORM
├── next.config.ts        # Configuração do Next.js
├── package.json          # Dependências do projeto
├── postcss.config.mjs    # Configuração do PostCSS
├── tsconfig.json         # Configuração do TypeScript
└── README.md             # Documentação do projeto
```

## 🛠️ Como Rodar o Projeto Localmente

Siga os passos abaixo para rodar o projeto na sua máquina:

1. Clonar o repositório

```bash
git clone https://github.com/Jose26362780/bewear-bootcamp-ecommerce-fullstack-club.git
cd bewear-bootcamp-ecommerce-fullstack-club

```

2. Instalar dependências

Certifique-se de ter o Node.js instalado (versão 18+ recomendada).
Depois, instale as dependências do projeto com:


```bash
npm install

```

3. Configurar variáveis de ambiente

Crie um arquivo .env na raiz do projeto e adicione as seguintes variáveis (ajuste com suas credenciais):

```bash
DATABASE_URL=postgresql://user:password@localhost:5432/db_name
STRIPE_SECRET_KEY=sk_test_xxxxxxxxxxxxx
STRIPE_PUBLIC_KEY=pk_test_xxxxxxxxxxxxx
GOOGLE_CLIENT_ID=seu-client-id
GOOGLE_CLIENT_SECRET=seu-client-secret
NEXTAUTH_SECRET=uma_chave_segura
NEXTAUTH_URL=http://localhost:3000

```
⚠️ Para usar o banco de dados Postgres, você pode rodá-lo via Docker ou usar uma instância no Neon.

4. Rodar migrações do banco

Execute as migrações para criar as tabelas:

```bash
npx drizzle-kit migrate

```
5. Iniciar o servidor de desenvolvimento

```bash
npm run dev

```
Acesse no navegador:

```bash
http://localhost:3000
```




## 🔗 Deploy 

![github](https://img.shields.io/badge/github-000000?style=for-the-badge&logo=github&logoColor=white)
![vercel](https://img.shields.io/badge/vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)






## 💻 Sobre mim 😄
 Entusiasta da programação e Engenheiro de Software com foco em desenvolvimento front-end rumo ao full stack. Dedicado a criar experiências digitais inovadoras que impactam o mundo através da tecnologia.

## 🔗 Contato 

[![linkedin](https://img.shields.io/badge/Linkedin-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/jose-martinez-352032222/)
[![gmail](https://img.shields.io/badge/Gmail-D14836?style=for-the-badge&logo=gmail&logoColor=white)](https://mailto:juniorjose1925@gmail.com)
[![portfolio](https://img.shields.io/badge/Jose.Dev-0A0A03?style=for-the-badge&logo=react&logoColor=whit)](https://my-portfolio-jose-martinez.netlify.app/)


## 📄 Licença

Este projeto está sob a licença MIT.






