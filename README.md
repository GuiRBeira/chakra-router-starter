<div align="center">

# 🎨 Chakra Router Starter

### A modern React starter template with Chakra UI v3 & React Router v6

*Stop rebuilding the same boilerplate for every project*

[![React](https://img.shields.io/badge/React-18-blue.svg)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue.svg)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-5-purple.svg)](https://vitejs.dev/)
[![Chakra UI](https://img.shields.io/badge/Chakra_UI-v3-teal.svg)](https://chakra-ui.com/)

</div>

---
> 🚧 **Status:** This project is under active development.  
> The core architecture and UI foundation are stable, while new components and examples are being added incrementally.
---

## ✨ Features

<table>
<tr>
<td width="50%">

### 🚀 Core Stack
- ⚡ **Vite** - Lightning fast build tool
- ⚛️ **React 18** - Latest React features
- 📘 **TypeScript** - Type safety
- 🎨 **Chakra UI v3** - Modern component library

</td>
<td width="50%">

### 🛠️ Developer Experience
- 🌗 Dark/Light mode toggle
- 🧭 React Router v6 routing
- 🔗 Path aliases (`@/`)
- 🧩 Lucide React icons
- 📦 Pre-configured snippets

</td>
</tr>
</table>

---

## 📁 Project Structure

```
src/
├── main.tsx                    # Application entry point
├── app/
│   └── router.tsx             # Route definitions
├── layouts/
│   └── RootLayout.tsx         # Base layout with navbar
├── pages/
│   ├── Home.tsx               # Home page
│   └── NotFound.tsx           # 404 page
├── components/
│   └── ui/
│       ├── provider.tsx       # Chakra UI v3 provider
│       ├── color-mode.tsx     # Theme mode management
│       ├── AppHeader.tsx      # Application header/navbar
│       ├── toaster.tsx        # Toast notifications
│       └── tooltip.tsx        # Tooltip component
└── lib/
    ├── env.ts                 # Environment variables
    └── theme.ts               # Chakra UI theme config
```

---

## 🚀 Getting Started

### Quick Start

Create a new project from this template using **degit** (no Git history):

```bash
npx degit GuiRBeira/chakra-router-starter my-app
cd my-app
npm install
npm run dev
```

### Open in Browser

Your app will be running at **[http://localhost:5173](http://localhost:5173)** 🎉

---

## 🧭 Routing

Routes are defined in **[src/app/router.tsx](src/app/router.tsx)**

**Example:**

```tsx
createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    children: [
      { index: true, element: <Home /> },
      { path: "*", element: <NotFound /> },
    ],
  },
])
```

---

## 🎨 Theme and Color Mode

The theme setup follows the **official Chakra UI v3 documentation**.

| Component | Location |
|-----------|----------|
| Provider | [src/components/ui/provider.tsx](src/components/ui/provider.tsx) |
| Color Mode | [src/components/ui/color-mode.tsx](src/components/ui/color-mode.tsx) |
| Theme Toggle | [src/components/ui/AppHeader.tsx](src/components/ui/AppHeader.tsx) |

You can safely replace or extend the global theme without changing the application structure.

---

## 🔗 Import Aliases

The `@/` alias points to `src/`.

**Example:**

```tsx
import { RootLayout } from "@/layouts/RootLayout"
```

**Configured via:**
- `tsconfig.app.json`
- `vite-tsconfig-paths`

---

## 🧩 Icons

This starter **does not use** `@chakra-ui/icons` (not compatible with Chakra UI v3).

Icons are provided by **[lucide-react](https://lucide.dev/)** ✨

---

## 🛠️ Requirements

- **Node.js 20+**
- **npm** / **pnpm** / **yarn**

---

## 📌 Philosophy

This starter is intentionally opinionated:

- ✅ **Fewer abstractions**
- ✅ **No magic generators**
- ✅ **Clear separation of concerns**
- ✅ **Easy to evolve into real products**

It is designed to scale from **small prototypes** to **production-ready applications**.

---

## 📖 Usage Guide

### 1️⃣ Adding a New Page

**Three simple steps:**

1. **Create the component:**
   ```tsx
   // src/pages/Dashboard.tsx
   export const Dashboard = () => {
     return <div>Dashboard Page</div>
   }
   ```

2. **Register the route:**
   ```tsx
   // src/app/router.tsx
   {
     path: "/dashboard",
     element: <Dashboard />,
   }
   ```

3. **Done!** 🎉

---

### 2️⃣ Customizing the Theme

Modify **[src/lib/theme.ts](src/lib/theme.ts)** to change colors or global styles:

```tsx
import { createSystem, defineConfig } from "@chakra-ui/react"

const config = defineConfig({
  theme: {
    tokens: {
      colors: {
        brand: {
          500: { value: "#0070f3" },
        },
      },
    },
  },
})

export const system = createSystem(config)
```

---

### 3️⃣ Using the Toaster (Notifications)

Use the official Chakra snippet for feedback:

```tsx
import { toaster } from "@/components/ui/toaster"

const MyButton = () => (
  <Button 
    onClick={() => toaster.create({ 
      title: "Success!", 
      type: "success" 
    })}
  >
    Show Toast
  </Button>
)
```

---

### 4️⃣ Handling Environment Variables

Add variables to `.env` and register them in **[src/lib/env.ts](src/lib/env.ts)** for type safety:

```tsx
// src/lib/env.ts
export const env = {
  API_URL: import.meta.env.VITE_API_URL || "http://localhost:3000",
}
```

---

## 📄 License

**MIT** - Feel free to use this template for any project!

---

<div align="center">

**Made with ❤️ by [GuiRBeira](https://github.com/GuiRBeira)**

⭐ Star this repo if you find it helpful!

</div>

