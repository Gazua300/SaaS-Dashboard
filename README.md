# SaaS Dashboard — Painel de Gestão e Análise

[![Live Demo](https://img.shields.io/badge/Live_App-Experimente-2ea44f?style=for-the-badge&logo=vercel)](https://saa-s-dashboard-eta.vercel.app/)
[![Portfolio](https://img.shields.io/badge/Autor-Flamarion_França-007acc?style=for-the-badge&logo=render)](https://meu-porfolio-two.vercel.app/)

O **SaaS Dashboard** é um painel autenticado que consulta a API do Meu Delivery Server para exibir indicadores e análises do estabelecimento autenticado, além de oferecer telas de consulta de clientes e produtos, edição de produtos e preferências da conta. Os dados são carregados pela API ao acessar as telas; os indicadores não são uma agregação global da plataforma nem uma atualização em tempo real.

---

## Demonstração

Explore a aplicação publicada e as aplicações relacionadas:

* 🌐 **SaaS Dashboard:** [https://saa-s-dashboard-eta.vercel.app/](https://saa-s-dashboard-eta.vercel.app/)
* 🛒 **Aplicativo para clientes:** [https://meu-delivery-eight.vercel.app/](https://meu-delivery-eight.vercel.app/)
* 💼 **Portfólio do Desenvolvedor:** [https://meu-porfolio-two.vercel.app/](https://meu-porfolio-two.vercel.app/)

🔑 **Credenciais de acesso à demonstração:**
* **Administrador:** `admin1@example.com`
* **Senha:** `password123`

As credenciais são preenchidas automaticamente na tela de login.

> 💡 **Fluxo de teste sugerido:** Faça login, navegue pelo dashboard e pela página de analytics, alterne o idioma entre inglês e português, consulte clientes e produtos, edite um produto e explore as configurações de perfil e preferências.
---

## Funcionalidades e tecnologias

Desenvolvido com **Vite**, **React**, **TypeScript** e **Tailwind CSS**, o painel inclui:

* **Dashboard e analytics:** indicadores, gráficos de receita e pedidos e distribuição por categoria, usando endpoints da API associados ao estabelecimento autenticado.
* **Clientes e produtos:** consulta e busca de clientes; consulta, filtragem e edição de produtos. A interface do painel não oferece cadastro nem remoção de produtos.
* **Edição de produtos validada:** o formulário de edição usa **React Hook Form** e **Zod**.
* **Configurações da conta:** edição de perfil, idioma e fuso horário.
* **Internacionalização:** alternância entre inglês e português com `i18next`.
* **Interface:** componentes React e ícones Lucide, com estilos utilitários do Tailwind CSS.

---

## Integração com a API

```text
┌───────────────────────────┐       ┌───────────────────────────┐
│  SaaS Dashboard           │ ────▶ │  Meu Delivery Server      │
│  Indicadores e gestão     │ ◀──── │  API e dados do sistema   │
└───────────────────────────┘       └───────────────────────────┘
```

O painel envia solicitações autenticadas à API, que fornece os dados do estabelecimento associado à sessão. Os gráficos e indicadores são consultados ao carregar as telas.

## Executar localmente

Requer Node.js e npm. A partir do diretório deste projeto:

```bash
npm install
```

Crie um arquivo `.env` na raiz do projeto:

```env
VITE_API_URL=http://localhost:3003
VITE_ORDER_NOTIFICATION_URL=http://localhost:5174/orders
```

`VITE_API_URL` deve apontar para a raiz do Meu Delivery Server. `VITE_ORDER_NOTIFICATION_URL` é o endereço da página de pedidos do Provider, aberta ao selecionar uma notificação de pedido; ajuste a URL conforme o endereço local ou publicado do Provider.

Inicie o servidor de desenvolvimento:

```bash
npm run dev
```

Outros comandos disponíveis:

```bash
npm run build
npm run preview
npm run lint
```