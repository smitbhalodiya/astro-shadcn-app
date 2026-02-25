# Astro + shadcn/ui Integration Example

This repository demonstrates how to integrate [shadcn/ui](https://ui.shadcn.com/) with [Astro](https://astro.build/) for building fast, beautiful web applications.

## 🚀 Features

- ✅ Complete Astro + shadcn/ui setup
- ✅ Multiple working examples with shadcn/ui components
- ✅ Dashboard implementations using shadcn/ui blocks
- ✅ Hero section from shadcn/studio
- ✅ Proper TypeScript configuration with path aliases
- ✅ Examples of static vs interactive components
- ✅ Solutions to common integration issues

## 📚 Tutorial

This repository accompanies the comprehensive tutorial article: **"How to Integrate shadcn/ui with Astro: A Complete Guide"**

The tutorial covers:
- Setting up Astro with React and Tailwind CSS
- Configuring shadcn/ui properly
- Understanding hydration directives
- Working with shadcn/ui blocks
- Building landing pages
- Troubleshooting common issues

## 🛠️ Getting Started

### Prerequisites

- Node.js 18 or higher
- pnpm (recommended) or npm

### Installation

```bash
# Clone the repository
git clone https://github.com/smitbhalodiya/astro-shadcn-app.git
cd astro-shadcn-app

# Install dependencies
pnpm install

# Start development server
pnpm dev
```

The site will be available at `http://localhost:4321`

## 📦 Project Structure

```
├── src/
│   ├── components/
│   │   ├── ui/              # shadcn/ui components
│   │   ├── sections/        # Page section components
│   │   └── *.tsx            # Custom React components
│   ├── layouts/             # Astro layouts
│   ├── pages/               # Astro pages
│   ├── lib/
│   │   └── utils.ts         # Utility functions (cn helper)
│   └── styles/
│       └── global.css       # Global styles with shadcn/ui theme
├── components.json          # shadcn/ui configuration
└── tsconfig.json            # TypeScript configuration with path aliases
```

## 🎨 Available Components

This project includes examples of various shadcn/ui components:

- **UI Components**: Button, Card, Dialog, Input, Label, Select, etc.
- **Blocks**: Dashboard layouts, Hero sections
- **Data Display**: Tables, Charts (Area Interactive)
- **Navigation**: Sidebar, Navigation menus

## 🧪 Key Concepts Demonstrated

### Hydration Directives

```astro
<!-- Static HTML (no JavaScript) -->
<Card />

<!-- Interactive (hydrated with JavaScript) -->
<Dialog client:load />
<ContactForm client:idle />
<Newsletter client:visible />
```

### Path Aliases

The project uses `@/` path aliases configured in `tsconfig.json`:

```typescript
import { Button } from "@/components/ui/button"
```

## 📋 Available Commands

| Command | Action |
|---------|--------|
| `pnpm install` | Install dependencies |
| `pnpm dev` | Start dev server at `localhost:4321` |
| `pnpm build` | Build production site to `./dist/` |
| `pnpm preview` | Preview production build locally |

## 🔗 Related Resources

- **Landing Page Template**: [shadcn Astro Bistro Free Template](https://shadcnstudio.com/templates/bistro-restaurant-template-free)
- **shadcn/ui Docs**: [ui.shadcn.com](https://ui.shadcn.com/)
- **shadcn/studio Blocks**: [shadcnstudio.com/blocks](https://shadcnstudio.com/blocks)
- **Astro Docs**: [docs.astro.build](https://docs.astro.build/)

## 📄 License

This project is open source and available for educational purposes.

## 🤝 Contributing

Feel free to open issues or submit pull requests to improve the examples and documentation.
