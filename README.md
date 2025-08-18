
# 💬 Chat Bot Frontend

A React-based chatbot interface built with [Vite](https://vitejs.dev/) for fast development and optimized builds.  
This is the **frontend** for the chatbot application.

---

## 🚀 About Vite
[Vite](https://vitejs.dev/) is a modern build tool and development server that offers:
- ⚡ **Fast cold starts** — powered by [esbuild](https://esbuild.github.io/) during development.
- 🔥 **Hot Module Replacement (HMR)** — instant updates without full page reloads.
- 📦 **Optimized production builds** — using Rollup under the hood.
- 🛠 **Easy configuration** — minimal setup, highly customizable.

---

## 🛠 Requirements

- **Node.js**: `22.18.0` (managed via `.nvm` file)  
  Install with [nvm](https://github.com/nvm-sh/nvm):
  ```bash
  nvm install 22.18.0
  nvm use 22.18.0

* **npm** (comes with Node.js) or **yarn** / **pnpm**

---

## 📦 Installation


1. **Install dependencies**

   ```bash
   npm install
   ```

---


## 🌱  Environment Variables


1. **Add .env variables**

   ```bash
   VITE_API_URL=https://api.example.com
   ```

---


## ▶️ Running the Project

### Development

```bash
npm run dev
```

* Default dev server: **[http://localhost:5173](http://localhost:5173)**

### Production Build

```bash
npm run build
```

* Output will be in the `dist/` directory.

### Preview Production Build

```bash
npm run preview
```

* Serves the built app locally.

---

# CSS Modules TypeScript Support

This project uses [typed-css-modules](https://github.com/skovy/typed-css-modules) to provide type safety and autocomplete for CSS modules in TypeScript files.

## How to generate CSS module type definitions

After adding or updating CSS module files, run:

```
npx tcm src
```

This will generate `.d.ts` files for all CSS modules in the `src` directory, allowing TypeScript to recognize your CSS class names.

---


## 🙌 Acknowledgments

* [Vite Documentation](https://vitejs.dev/)
* [React Documentation](https://react.dev/)

---

## 📜 License

This project is licensed under the [MIT License](LICENSE).

```
```
