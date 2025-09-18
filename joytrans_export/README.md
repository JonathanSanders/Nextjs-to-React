
# 🚀 JoyTrans - Professional Translation Services Website

A modern, high-performance Next.js website for professional translation services with AI-powered features and human verification.

## 📋 Table of Contents
- [Quick Start](#quick-start)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Development](#development)
- [Project Structure](#project-structure)
- [Features](#features)
- [Deployment](#deployment)
- [Troubleshooting](#troubleshooting)

## ⚡ Quick Start

```bash
# 1. Navigate to the app directory
cd app

# 2. Install dependencies
yarn install

# 3. Run development server
yarn dev

# 4. Open in browser
open http://localhost:3000
```

## 🔧 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (version 18.0 or later)
  - Download from [nodejs.org](https://nodejs.org/)
  - Verify: `node --version`

- **Yarn** (recommended) or npm
  - Install Yarn: `npm install -g yarn`
  - Verify: `yarn --version`

- **Visual Studio Code** (recommended)
  - Download from [code.visualstudio.com](https://code.visualstudio.com/)
  - Install recommended extensions (see below)

## 📦 Installation

### Step 1: Extract and Navigate
```bash
# Extract the project (if downloaded as zip)
# Navigate to project directory
cd joytrans_export/app
```

### Step 2: Install Dependencies
```bash
# Using Yarn (recommended)
yarn install

# Or using npm
npm install
```

### Step 3: Environment Setup
The project includes a default `.env.local` file. No additional environment setup is required for local development.

## 🏃‍♂️ Development

### Start Development Server
```bash
yarn dev
```

The application will be available at `http://localhost:3000`

### Available Scripts
```bash
yarn dev          # Start development server
yarn build        # Create production build
yarn start        # Start production server
yarn lint         # Run ESLint
yarn type-check   # Run TypeScript compiler check
```

## 📁 Project Structure

```
joytrans_export/
└── app/                          # Next.js application
    ├── app/                      # App Router directory
    │   ├── layout.tsx           # Root layout
    │   ├── page.tsx             # Homepage
    │   ├── globals.css          # Global styles
    │   └── [industry]/          # Dynamic industry pages
    ├── components/              # React components
    │   ├── ui/                  # UI components (shadcn/ui)
    │   ├── sections/            # Page sections
    │   ├── layout/              # Layout components
    │   ├── translation/         # Translation functionality
    │   └── common/              # Common utilities
    ├── public/                  # Static assets
    ├── package.json            # Dependencies and scripts
    ├── next.config.js          # Next.js configuration
    ├── tailwind.config.js      # Tailwind CSS configuration
    └── tsconfig.json           # TypeScript configuration
```

## ✨ Features

### 🎯 Core Features
- **Modern React/Next.js** - App Router, TypeScript, Server Components
- **Responsive Design** - Mobile-first, works on all devices
- **Dark Mode Support** - Toggle between light and dark themes
- **SEO Optimized** - Meta tags, Open Graph, structured data
- **Performance Optimized** - Code splitting, image optimization
- **Translation Form** - Interactive translation interface
- **Industry Pages** - Specialized landing pages for different sectors

### 🛠 Technical Stack
- **Framework:** Next.js 14.2.28
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **UI Components:** shadcn/ui + Radix UI
- **Icons:** Lucide React
- **Animations:** Framer Motion
- **Forms:** React Hook Form + Zod validation

### 📱 Responsive Sections
- Hero with translation trial
- Features showcase
- How it works process
- Service options
- Industry solutions
- Trust signals
- Statistics display

## 🎨 Visual Studio Code Setup

### Recommended Extensions
Install these VS Code extensions for the best development experience:

```json
{
  "recommendations": [
    "bradlc.vscode-tailwindcss",
    "esbenp.prettier-vscode", 
    "ms-vscode.vscode-typescript-next",
    "formulahendry.auto-rename-tag",
    "christian-kohler.path-intellisense",
    "ms-vscode.vscode-json"
  ]
}
```

### VS Code Settings
Add to your workspace settings (`.vscode/settings.json`):

```json
{
  "typescript.preferences.importModuleSpecifier": "relative",
  "editor.formatOnSave": true,
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "tailwindCSS.includeLanguages": {
    "typescript": "javascript",
    "typescriptreact": "javascript"
  },
  "editor.quickSuggestions": {
    "strings": true
  }
}
```

## 🚀 Deployment

### Build for Production
```bash
yarn build
```

### Deployment Options
- **Vercel** (Recommended)
  ```bash
  npm install -g vercel
  vercel
  ```

- **Netlify**
  - Connect GitHub repository
  - Build command: `yarn build`
  - Publish directory: `out`

- **Traditional Hosting**
  ```bash
  yarn build
  yarn export  # Static export if needed
  ```

## 🔧 Troubleshooting

### Common Issues

#### Port Already in Use
```bash
# Kill process on port 3000
lsof -ti:3000 | xargs kill -9

# Or use different port
yarn dev -p 3001
```

#### Module Not Found Errors
```bash
# Clear cache and reinstall
rm -rf node_modules yarn.lock
yarn install
```

#### TypeScript Errors
```bash
# Check types
yarn type-check

# Regenerate types
rm -rf .next
yarn dev
```

#### Styling Issues
```bash
# Rebuild Tailwind
rm -rf .next
yarn dev
```

### Development Tips

1. **Hot Reload**: Changes are automatically reflected in the browser
2. **Component Structure**: Use the existing component patterns
3. **Styling**: Use Tailwind classes, check `tailwind.config.js` for custom values
4. **Icons**: Import from `lucide-react`
5. **TypeScript**: Enable strict mode in VS Code for better error checking

## 📞 Support

### Documentation
- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [shadcn/ui](https://ui.shadcn.com/)

### File Structure Guide
- `app/page.tsx` - Main homepage
- `components/sections/` - Page sections (Hero, Features, etc.)
- `components/ui/` - Reusable UI components
- `components/layout/` - Header, Footer, Navigation
- `app/globals.css` - Global styles and Tailwind imports

## 🎯 Next Steps

1. **Run the development server** and explore the site
2. **Modify content** in the section components
3. **Add new pages** using the App Router pattern
4. **Customize styling** using Tailwind CSS
5. **Deploy to production** using your preferred platform

---

**Happy coding! 🚀**

Built with ❤️ using Next.js, TypeScript, and Tailwind CSS.
