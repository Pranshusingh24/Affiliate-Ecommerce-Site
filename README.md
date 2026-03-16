# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

# Ignis – Premium Induction Cookers (React App)

A full React project — no CDN, no Babel in the browser. Proper component-based architecture with ES modules.

## Project Structure

```
ignis-react/
├── public/
│   └── index.html              ← HTML shell
├── src/
│   ├── index.js                ← React entry point
│   ├── index.css               ← Global styles & design tokens
│   ├── App.jsx                 ← Root component + page routing
│   │
│   ├── context/
│   │   └── RouterContext.js    ← Custom router (RouterCtx + useRouter hook)
│   │
│   ├── data/
│   │   ├── products.js         ← All 6 products
│   │   ├── blogPosts.js        ← 4 blog articles
│   │   └── reviews.js          ← 6 customer reviews
│   │
│   ├── components/
│   │   ├── Navbar.jsx          ← Top bar + nav + mobile menu
│   │   ├── Footer.jsx          ← Footer with links & social icons
│   │   ├── ProductCard.jsx     ← Reusable product card
│   │   ├── BlogCard.jsx        ← Reusable blog card
│   │   ├── Stars.jsx           ← Star rating display
│   │   ├── PageHeader.jsx      ← Shared page banner
│   │   ├── Loader.jsx          ← Spinner shown between pages
│   │   └── SocialIcons.jsx     ← SVG social icons (FB, Twitter, IG, YT, LI)
│   │
│   └── pages/
│       ├── HomePage.jsx        ← Full landing page
│       ├── ProductsPage.jsx    ← Product listing with search & filter
│       ├── ProductDetailPage.jsx ← Single product with tabs & buy buttons
│       ├── AboutPage.jsx       ← Company story & stats
│       ├── BlogPage.jsx        ← Blog listing
│       ├── BlogPostPage.jsx    ← Single blog article
│       ├── ContactPage.jsx     ← Contact form
│       ├── PrivacyPage.jsx     ← Privacy policy
│       ├── TermsPage.jsx       ← Terms & conditions
│       └── NotFoundPage.jsx    ← 404 page
│
├── package.json
└── README.md
```

## Getting Started

### 1. Install dependencies
```bash
npm install
```

### 2. Start development server
```bash
npm start
```
Opens at **http://localhost:3000**

### 3. Build for production
```bash
npm run build
```
Outputs optimised files to the `build/` folder.

## Notes

- **No React Router** — uses a lightweight custom `RouterContext` with `useState` for client-side navigation. To switch to React Router v6, replace `RouterContext.js` and update `useRouter()` calls to `useNavigate()` / `useParams()`.
- **No external UI libraries** — all styling is plain CSS in `index.css` using CSS custom properties.
- **Affiliate links** — Amazon & Flipkart buy buttons in `ProductDetailPage` open in a new tab using the links from `data/products.js`.
