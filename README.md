<div align="center">

# ⌚ TECH-CHRONOS

**Landing Page Premium para Smartwatches**

[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![TailwindCSS](https://img.shields.io/badge/Tailwind-3-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-13-FF0055?style=for-the-badge&logo=framer&logoColor=white)](https://www.framer.com/motion/)

[🚀 Demo ao Vivo](#) · [📦 Repositório](https://github.com/gustaoss6/pagina-de-vendas)

</div>

---

## 📋 Sobre o Projeto

O **Tech-Chronos** é uma landing page de vendas de alto impacto para smartwatches premium, desenvolvida com foco em conversão e experiência do usuário. O design segue o padrão **"Deep Space"** — fundos escuros profundos com acentos em azul tecnológico — criando uma estética de luxo sofisticado.

### ✨ Funcionalidades

- 🎯 **Hero Section** animado com efeito parallax e chamada para ação
- 📱 **Layout Responsivo** — desktop, tablet e mobile (bottom navigation nativo)
- 💡 **Sticky CTA** flutuante que aparece após rolar o hero
- 🫀 **Seção de Saúde** com animação de pulso nos ícones biométricos
- 🔍 **Efeito Parallax** no banner de especificações
- 🛍️ **Modal de Lead Capture** integrado ao Web3Forms antes do redirecionamento
- 🚀 **Scroll suave** com rolagem anchorada por seção

---

## 🛠️ Stack Tecnológica

| Tecnologia | Versão | Função |
|---|---|---|
| **React** | 19 | Framework UI |
| **Vite** | 8 | Build tool e dev server |
| **TailwindCSS** | 3 | Estilização utilitária |
| **Framer Motion** | 13 | Animações e transições |
| **Web3Forms** | API | Captura de leads sem backend |

---

## 🚀 Como Rodar Localmente

### Pré-requisitos
- [Node.js](https://nodejs.org/) v18 ou superior
- npm ou yarn

### Instalação

```bash
# 1. Clone o repositório
git clone https://github.com/gustaoss6/pagina-de-vendas.git
cd pagina-de-vendas

# 2. Instale as dependências
npm install

# 3. Configure as variáveis de ambiente
cp .env.example .env
# Edite o .env com sua chave do Web3Forms

# 4. Inicie o servidor de desenvolvimento
npm run dev
```

O projeto estará disponível em `http://localhost:5173/`

---

## ⚙️ Variáveis de Ambiente

Crie um arquivo `.env` na raiz do projeto (baseado no `.env.example`):

```env
# Chave de acesso ao Web3Forms para captura de leads
# Obtenha a sua gratuitamente em: https://web3forms.com/
VITE_WEB3FORMS_KEY=sua_chave_aqui
```

> ⚠️ **Nunca commite o arquivo `.env` com valores reais.** O `.gitignore` já está configurado para protegê-lo.

---

## 📁 Estrutura do Projeto

```
tech-chronos/
├── public/
│   ├── images/          # Imagens dos produtos (img1-img6)
│   ├── favicon.svg
│   └── icons.svg
├── src/
│   ├── components/
│   │   ├── BuyModal.jsx     # Modal de lead capture + redirect ML
│   │   ├── ContactForm.jsx  # Formulário de contato
│   │   └── Hero.jsx         # (Legado - lógica migrada ao App.jsx)
│   ├── App.jsx          # Componente principal — toda a landing page
│   ├── App.css
│   ├── index.css        # Estilos globais + classes customizadas
│   └── main.jsx
├── .env.example         # Modelo de variáveis de ambiente
├── .gitignore
├── index.html
├── package.json
├── tailwind.config.js
└── vite.config.js
```

---

## 🔄 Fluxo de Conversão

```
Usuário visita a página
       ↓
Rola até a seção de oferta (#buy)
       ↓
Clica em "COMPRE AGORA COM DESCONTO"
       ↓
Modal abre → Captura Nome + E-mail
       ↓
Lead enviado ao Web3Forms (painel do proprietário)
       ↓
Redirecionamento para https://www.mercadolivre.com.br/
```

---

## 📦 Scripts Disponíveis

```bash
npm run dev       # Inicia o servidor de desenvolvimento com HMR
npm run build     # Gera o build de produção em /dist
npm run preview   # Visualiza o build de produção localmente
npm run lint      # Executa o linter (oxlint)
```

---

## 🎨 Design System

O projeto implementa o design system **Titanium Pulse**, com:
- **Fonte de títulos:** Montserrat (700)
- **Fonte de corpo:** Inter (400/600)
- **Cor primária:** `#adc6ff` (Tech Blue)
- **Background:** `#111317` (Deep Space)
- **Glass panels:** backdrop-blur com borda semi-transparente

---

## 📄 Licença

Este projeto é propriedade privada de **@gustaoss6**. Todos os direitos reservados.

---

<div align="center">
  Desenvolvido com ❤️ por <a href="https://github.com/gustaoss6">gustaoss6</a>
</div>
