# Clueso 🎥

> A modern, full-featured video content creation and management platform built with cutting-edge web technologies.

[![Live Demo](https://img.shields.io/badge/demo-live-brightgreen)](https://clueso-delta.vercel.app/)
[![React](https://img.shields.io/badge/React-19-blue)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.6-blue)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-6.0-purple)](https://vitejs.dev/)
[![Supabase](https://img.shields.io/badge/Supabase-Backend-green)](https://supabase.com/)

🔗 **Live Demo**: [https://clueso-delta.vercel.app/](https://clueso-delta.vercel.app/)

## 📖 Table of Contents

- [Overview](#overview)
- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Project Architecture](#-project-architecture)
- [Getting Started](#-getting-started)
- [Available Scripts](#-available-scripts)
- [Project Structure](#-project-structure)
- [Environment Variables](#-environment-variables)
- [Deployment](#-deployment)
- [Contributing](#-contributing)
- [License](#-license)

## Overview

Clueso is a comprehensive video content creation and management platform designed for modern content creators and teams. Built with React 19 and TypeScript, it provides a seamless experience for creating, organizing, and managing video content with enterprise-grade security and performance.

## 🌟 Features

### Core Features

- 🔐 **User Authentication** - Secure authentication and authorization with Supabase Auth
- 🎬 **Video Management** - Create, edit, organize, and manage video content
- 📊 **Dashboard Analytics** - Comprehensive analytics and project management dashboard
- 👥 **Team Collaboration** - Multi-user support with role-based access control
- 🎨 **Responsive Design** - Beautiful, mobile-first UI with Tailwind CSS and Radix UI

### Technical Features

- ⚡ **Fast Performance** - Built with Vite for lightning-fast HMR and build times
- 🎯 **Type Safety** - Full TypeScript implementation for robust code
- 🔄 **Real-time Updates** - Live data synchronization with Supabase
- 📱 **Progressive Web App** - Installable PWA with offline capabilities
- 🎭 **Modern UI/UX** - Smooth animations and transitions with Tailwind Animate
- 🌙 **Dark Mode Ready** - Built-in dark mode support
- ♿ **Accessible** - WCAG compliant with Radix UI primitives

### Business Features

- 💼 **Enterprise Solutions** - Dedicated enterprise features and support
- 💰 **Flexible Pricing** - Multiple pricing tiers for different needs
- 📈 **Advanced Analytics** - Deep insights into usage and performance
- 🎓 **Resources & Documentation** - Comprehensive help and learning materials
- 🚀 **Product Demo** - Interactive demo to explore features

## 🚀 Tech Stack

### Frontend

- **Framework**: [React 19](https://react.dev/) with [TypeScript 5.6](https://www.typescriptlang.org/)
- **Build Tool**: [Vite 6.0](https://vitejs.dev/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **UI Components**: [Radix UI](https://www.radix-ui.com/), [shadcn/ui](https://ui.shadcn.com/)
- **Routing**: [React Router DOM v7](https://reactrouter.com/)
- **State Management**: [TanStack Query (React Query) v5](https://tanstack.com/query/latest)
- **Form Handling**: [React Hook Form](https://react-hook-form.com/)
- **Data Visualization**: [Recharts](https://recharts.org/)
- **Animations**: Tailwind Animate, Framer Motion
- **Icons**: [Lucide React](https://lucide.dev/)

### Backend & Services

- **Backend as a Service**: [Supabase](https://supabase.com/)
  - Authentication
  - PostgreSQL Database
  - Real-time Subscriptions
  - Storage
  - Row Level Security (RLS)

### Development Tools

- **Code Quality**: ESLint, TypeScript ESLint
- **Package Manager**: npm
- **Version Control**: Git
- **Deployment**: Vercel
- **API Requests**: Axios / Fetch API

## 🏗️ Project Architecture

Clueso follows a modern, scalable architecture:

```
┌─────────────────────────────────────────┐
│           Client (Browser)              │
│     React 19 + TypeScript + Vite        │
└─────────────────┬───────────────────────┘
                  │
                  │ HTTPS
                  │
┌─────────────────▼───────────────────────┐
│          Supabase Backend               │
│  ┌────────────┬──────────┬───────────┐  │
│  │    Auth    │   DB     │  Storage  │  │
│  │ (JWT)      │(Postgres)│  (S3-like)│  │
│  └────────────┴──────────┴───────────┘  │
└─────────────────────────────────────────┘
```

### Key Design Patterns

- **Component-Based Architecture** - Reusable, composable components
- **Context API** - Global state management for auth and theme
- **Custom Hooks** - Reusable logic abstraction
- **Layout System** - Consistent page layouts
- **Atomic Design** - UI components organized by complexity

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v18.0.0 or higher) - [Download](https://nodejs.org/)
- **npm** (v9.0.0 or higher) or **yarn** (v1.22.0 or higher)
- **Git** - [Download](https://git-scm.com/)
- **Supabase Account** - [Sign up](https://supabase.com/)

### Supabase Setup

1. Create a new project in [Supabase Dashboard](https://app.supabase.com/)
2. Navigate to **Settings** → **API**
3. Copy your **Project URL** and **anon/public** key
4. (Optional) Set up database tables and authentication providers

## 🛠️ Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/Clueso.git
cd Clueso
```

### 2. Install Dependencies

```bash
npm install
# or
yarn install
```

### 3. Environment Configuration

Create a `.env` file in the root directory and add your Supabase credentials:

```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
```

⚠️ **Important**: Never commit your `.env` file to version control. It's already included in `.gitignore`.

### 4. Start Development Server

```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### 5. Build for Production

```bash
npm run build
```

The production-ready files will be generated in the `dist/` directory.

### 6. Preview Production Build

```bash
npm run preview
```

## 📦 Available Scripts

| Command              | Description                                                  |
| -------------------- | ------------------------------------------------------------ |
| `npm run dev`        | Start development server with hot reload at `localhost:5173` |
| `npm run build`      | Build for production (output: `dist/` directory)             |
| `npm run preview`    | Preview production build locally                             |
| `npm run lint`       | Run ESLint to check code quality                             |
| `npm run type-check` | Run TypeScript compiler to check types                       |

## 🗂️ Project Structure

```
Clueso/
├── public/                      # Static assets served directly
│   └── favicon.ico             # App favicon
│
├── src/                        # Source code
│   ├── assets/                 # Images, fonts, and other assets
│   │
│   ├── components/             # React components
│   │   ├── ui/                 # shadcn/ui components (Radix UI primitives)
│   │   │   ├── button.tsx
│   │   │   ├── card.tsx
│   │   │   ├── dialog.tsx
│   │   │   ├── form.tsx
│   │   │   └── ... (40+ components)
│   │   │
│   │   ├── landing/            # Landing page components
│   │   │   ├── Navbar.tsx
│   │   │   ├── HeroSection.tsx
│   │   │   ├── FeatureSection.tsx
│   │   │   ├── HowItWorksSection.tsx
│   │   │   ├── TestimonialsSection.tsx
│   │   │   ├── CTASection.tsx
│   │   │   └── Footer.tsx
│   │   │
│   │   ├── dashboard/          # Dashboard components
│   │   │   ├── DashboardHeader.tsx
│   │   │   └── DashboardSidebar.tsx
│   │   │
│   │   └── NavLink.tsx         # Custom navigation link
│   │
│   ├── contexts/               # React Context providers
│   │   └── AuthContext.tsx     # Authentication context
│   │
│   ├── hooks/                  # Custom React hooks
│   │   ├── use-mobile.tsx      # Responsive mobile detection
│   │   └── use-toast.ts        # Toast notification hook
│   │
│   ├── layouts/                # Page layouts
│   │   └── DashboardLayout.tsx # Dashboard wrapper layout
│   │
│   ├── lib/                    # Utility libraries
│   │   ├── supabase.ts         # Supabase client configuration
│   │   └── utils.ts            # Helper functions (cn, etc.)
│   │
│   ├── pages/                  # Page components (Routes)
│   │   ├── Landing.tsx         # Home page
│   │   ├── Auth.tsx            # Login/Signup page
│   │   ├── Dashboard.tsx       # Main dashboard
│   │   ├── Videos.tsx          # Video listing
│   │   ├── CreateVideo.tsx     # Video creation
│   │   ├── Features.tsx        # Features showcase
│   │   ├── Pricing.tsx         # Pricing plans
│   │   ├── Resources.tsx       # Help & resources
│   │   ├── Enterprise.tsx      # Enterprise solutions
│   │   ├── Demo.tsx            # Product demo
│   │   └── NotFound.tsx        # 404 page
│   │
│   ├── App.tsx                 # Root component with routing
│   ├── App.css                 # App-specific styles
│   ├── main.tsx                # App entry point
│   └── index.css               # Global styles & Tailwind
│
├── .env                        # Environment variables (not in repo)
├── .gitignore                  # Git ignore rules
├── eslint.config.js            # ESLint configuration
├── index.html                  # HTML entry point
├── package.json                # Dependencies and scripts
├── postcss.config.js           # PostCSS configuration
├── tailwind.config.js          # Tailwind CSS configuration
├── tsconfig.json               # TypeScript configuration
├── tsconfig.app.json           # App-specific TS config
├── tsconfig.node.json          # Node-specific TS config
├── vercel.json                 # Vercel deployment config
└── vite.config.ts              # Vite configuration
```

### Component Architecture

- **`ui/`** - Atomic, reusable UI primitives (buttons, inputs, modals, etc.)
- **`landing/`** - Marketing website components
- **`dashboard/`** - Application dashboard components
- **`pages/`** - Route-level page components

## 🌐 Application Pages & Routes

| Route            | Component   | Description                                |
| ---------------- | ----------- | ------------------------------------------ |
| `/`              | Landing     | Marketing home page with features and CTAs |
| `/auth`          | Auth        | User login and registration                |
| `/dashboard`     | Dashboard   | Main application dashboard with analytics  |
| `/videos`        | Videos      | Video library and management               |
| `/videos/create` | CreateVideo | Video creation interface                   |
| `/features`      | Features    | Product features showcase                  |
| `/pricing`       | Pricing     | Pricing plans and comparison               |
| `/resources`     | Resources   | Help center and documentation              |
| `/enterprise`    | Enterprise  | Enterprise solutions and contact           |
| `/demo`          | Demo        | Interactive product demonstration          |
| `*`              | NotFound    | 404 error page                             |

## 🔑 Environment Variables

Create a `.env` file in the root directory with the following variables:

| Variable                 | Description                        | Required | Example                                   |
| ------------------------ | ---------------------------------- | -------- | ----------------------------------------- |
| `VITE_SUPABASE_URL`      | Your Supabase project URL          | ✅ Yes   | `https://xxxxx.supabase.co`               |
| `VITE_SUPABASE_ANON_KEY` | Your Supabase anonymous/public key | ✅ Yes   | `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...` |

### How to Get These Values

1. Go to [Supabase Dashboard](https://app.supabase.com/)
2. Select your project
3. Navigate to **Settings** → **API**
4. Copy the **Project URL** (for `VITE_SUPABASE_URL`)
5. Copy the **anon/public** key (for `VITE_SUPABASE_ANON_KEY`)

### Security Note

⚠️ **Never commit your `.env` file to version control!** The anon key is safe to use in client-side code as it's protected by Supabase Row Level Security (RLS), but keep your service role key private.

## 🚀 Deployment

### Deploy to Vercel (Recommended)

Vercel provides the best deployment experience for React/Vite applications with zero configuration.

#### Step 1: Push to GitHub

```bash
git add .
git commit -m "Initial commit"
git push origin main
```

#### Step 2: Deploy to Vercel

1. Visit [vercel.com](https://vercel.com) and sign in with GitHub
2. Click **"Add New Project"**
3. Import your **Clueso** repository
4. Configure your project:
   - **Framework Preset**: Vite (auto-detected)
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
   - **Install Command**: `npm install`

#### Step 3: Add Environment Variables

In the Vercel dashboard, add these environment variables:

- `VITE_SUPABASE_URL` → Your Supabase URL
- `VITE_SUPABASE_ANON_KEY` → Your Supabase anon key

#### Step 4: Deploy

Click **"Deploy"** and wait 1-2 minutes. You'll get a live URL like:

```
https://clueso-delta.vercel.app/
```

#### Automatic Deployments

Every push to `main` branch will automatically trigger a new deployment! 🚀

---

### Deploy to Netlify

1. Push your code to GitHub
2. Visit [netlify.com](https://netlify.com) and sign in
3. Click **"Add new site"** → **"Import an existing project"**
4. Connect to GitHub and select your repository
5. Configure build settings:
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`
6. Add environment variables in **Site settings** → **Environment variables**
7. Click **"Deploy site"**

---

### Deploy to GitHub Pages

#### Step 1: Install gh-pages

```bash
npm install --save-dev gh-pages
```

#### Step 2: Update `package.json`

Add these scripts:

```json
{
  "homepage": "https://YOUR_USERNAME.github.io/Clueso",
  "scripts": {
    "predeploy": "npm run build",
    "deploy": "gh-pages -d dist"
  }
}
```

#### Step 3: Update `vite.config.ts`

```typescript
export default defineConfig({
  base: "/Clueso/",
  // ... other config
});
```

#### Step 4: Deploy

```bash
npm run deploy
```

#### Step 5: Enable GitHub Pages

1. Go to your repository settings
2. **Pages** → **Source**: Select `gh-pages` branch
3. Your site will be live at `https://YOUR_USERNAME.github.io/Clueso/`

---

### Manual Deployment (Any Static Host)

Build the project:

```bash
npm run build
```

Upload the `dist/` folder to any static hosting service:

- AWS S3 + CloudFront
- Google Cloud Storage
- Azure Static Web Apps
- DigitalOcean App Platform
- Cloudflare Pages
- Render

## 🧪 Testing

```bash
# Run tests (if configured)
npm run test

# Run tests in watch mode
npm run test:watch

# Generate coverage report
npm run test:coverage
```

## 🐛 Troubleshooting

### Common Issues

**Issue**: Build fails with TypeScript errors

```bash
# Solution: Check for type errors
npm run type-check
```

**Issue**: Environment variables not working

```bash
# Solution: Ensure your .env file exists and variables start with VITE_
# Restart the dev server after changing .env
```

**Issue**: Supabase connection fails

- Verify your Supabase URL and anon key are correct
- Check if your Supabase project is active
- Ensure you've set up Row Level Security (RLS) policies

**Issue**: Port 5173 already in use

```bash
# Solution: Kill the process or use a different port
npm run dev -- --port 3000
```

## 🔒 Security Best Practices

- ✅ Never commit `.env` files to version control
- ✅ Use Supabase Row Level Security (RLS) for database access
- ✅ Implement proper authentication flows
- ✅ Validate all user inputs
- ✅ Use HTTPS in production
- ✅ Keep dependencies updated: `npm audit` and `npm update`
- ✅ Use environment-specific configurations

## 🎯 Performance Optimization

- **Code Splitting** - Automatic with Vite and React.lazy()
- **Tree Shaking** - Unused code eliminated in production builds
- **Asset Optimization** - Images and assets optimized by Vite
- **Lazy Loading** - Components loaded on demand
- **Caching** - React Query caches API responses
- **Bundle Analysis** - Use `npm run build` to see bundle sizes

## 📚 Additional Resources

- [React Documentation](https://react.dev/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Vite Guide](https://vitejs.dev/guide/)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [Supabase Documentation](https://supabase.com/docs)
- [shadcn/ui Components](https://ui.shadcn.com/)
- [React Router](https://reactrouter.com/)
- [TanStack Query](https://tanstack.com/query/latest)

## 🤝 Contributing

We welcome contributions! Here's how you can help:

### Contribution Workflow

1. **Fork the repository**
2. **Create a feature branch**
   ```bash
   git checkout -b feature/amazing-feature
   ```
3. **Make your changes**
4. **Commit your changes**
   ```bash
   git commit -m "Add some amazing feature"
   ```
5. **Push to the branch**
   ```bash
   git push origin feature/amazing-feature
   ```
6. **Open a Pull Request**

### Code Style

- Follow the existing code style
- Use TypeScript for type safety
- Write meaningful commit messages
- Add comments for complex logic
- Run `npm run lint` before committing

### Pull Request Guidelines

- Provide a clear description of the changes
- Reference any related issues
- Ensure all tests pass
- Update documentation if needed
- Keep PRs focused on a single feature/fix

## 📊 Project Status

- ✅ **Status**: Active Development
- 🌐 **Live Demo**: [https://clueso-delta.vercel.app/](https://clueso-delta.vercel.app/)
- 🔄 **Version**: 0.0.0 (Initial Release)
- 📅 **Last Updated**: December 2025

## 🗺️ Roadmap

### Phase 1 - Core Features ✅

- [x] User authentication
- [x] Dashboard interface
- [x] Video management
- [x] Landing pages

### Phase 2 - Enhanced Features 🚧

- [ ] Advanced video editor
- [ ] Team collaboration tools
- [ ] Analytics dashboard
- [ ] API integrations

### Phase 3 - Enterprise Features 📋

- [ ] SSO integration
- [ ] Advanced security features
- [ ] Custom branding
- [ ] Priority support

## 💬 Support & Community

- 📧 **Email**: support@clueso.com
- 🐛 **Bug Reports**: [GitHub Issues](https://github.com/YOUR_USERNAME/Clueso/issues)
- 💡 **Feature Requests**: [GitHub Discussions](https://github.com/YOUR_USERNAME/Clueso/discussions)
- 📖 **Documentation**: [Wiki](https://github.com/YOUR_USERNAME/Clueso/wiki)

## 👨‍💻 Authors

**Your Name**

- GitHub: [@YOUR_USERNAME](https://github.com/YOUR_USERNAME)
- LinkedIn: [Your LinkedIn](https://linkedin.com/in/your-profile)
- Email: your.email@example.com

## 🙏 Acknowledgments

- [React Team](https://react.dev/) for the amazing framework
- [Vercel](https://vercel.com/) for hosting
- [Supabase](https://supabase.com/) for backend services
- [shadcn](https://ui.shadcn.com/) for beautiful UI components
- [Radix UI](https://www.radix-ui.com/) for accessible primitives

## 📄 License

This project is licensed under the **MIT License** - see the [LICENSE](LICENSE) file for details.

---

[Live Demo](https://clueso-delta.vercel.app/) 

**Built with ❤️ using React, TypeScript, and Modern Web Technologies**

⭐ **Star this repo if you find it helpful!**



