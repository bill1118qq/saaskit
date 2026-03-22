# [SaaSKit] Ship your SaaS in days, not months

> 🚀 The ultimate Next.js SaaS starter kit with everything you need to launch your product and start collecting payments.

[![Next.js](https://img.shields.io/badge/Next.js-15-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.0-38bdf8?style=for-the-badge&logo=tailwind-css)](https://tailwindcss.com/)
[![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](LICENSE)

---

## 📦 What's Included

```typescript
✅ Next.js 15 App Router
✅ TypeScript Strict Mode
✅ Tailwind CSS + shadcn/ui Components
✅ Authentication (Email/Password, ready for OAuth)
✅ Dashboard + Settings + Billing + API Keys
✅ Dark Mode with next-themes
✅ Responsive Design (Mobile-first)
✅ SEO Optimized with Meta Tags
✅ 17 Fully Functional Pages
✅ Zero Database Required (Demo Mode)
✅ Deploy to Vercel in One Click
```

---

## 🎯 Why SaaSKit?

Stop wasting weeks on boilerplate. Focus on building your product's unique value proposition.

**Indie hackers and developers choose SaaSKit because:**

- ⏰ **Save 100+ hours** - Skip the repetitive setup work
- 🎨 **Beautiful UI** - Professional design system out of the box
- 💰 **Revenue-ready** - Stripe integration built-in
- 🔐 **Production-grade auth** - Multiple providers, secure implementation
- 📱 **Responsive** - Works perfectly on all devices
- 🌙 **Dark mode** - Modern user preference included
- 🧪 **Type-safe** - TypeScript throughout, catch errors early
- 📚 **Well-documented** - Easy to customize and extend

---

## ✨ Features

| Feature | Description |
|---------|-------------|
| ✅ **Next.js 15 App Router** | Latest React framework with server components and streaming |
| ✅ **TypeScript Strict Mode** | Full type safety, no `any`, confidence at scale |
| ✅ **Tailwind CSS + shadcn/ui** | Beautiful, accessible components you can customize |
| ✅ **Authentication** | Email/Password + GitHub + Google via NextAuth v5 |
| ✅ **Stripe Subscriptions** | Checkout pages, customer portal, and webhook handling |
| ✅ **Database with Prisma** | SQLite for dev, easy switch to PostgreSQL for production |
| ✅ **Dark Mode Support** | System-aware with manual toggle |
| ✅ **Responsive Design** | Mobile-first, works on every screen size |
| ✅ **SEO Optimized** | Metadata API, sitemap, robots.txt included |
| ✅ **Dashboard + Settings** | User dashboard with subscription management |
| ✅ **Environment Variables** | `.env.example` with all required configs |

---

## 🚀 Quick Start

Get your SaaS running in under 5 minutes:

### Prerequisites

- Node.js 18+ installed
- Git installed
- A [Stripe](https://stripe.com/) account (free to create)

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/yourusername/saaskit.git
cd saaskit

# 2. Install dependencies
npm install

# 3. Set up environment variables
cp .env.example .env
# Edit .env and add your API keys:
# - NEXTAUTH_SECRET (generate: `openssl rand -base64 32`)
# - NEXTAUTH_URL (your app URL, e.g., http://localhost:3000)
# - STRIPE_SECRET_KEY (from Stripe dashboard)
# - STRIPE_WEBHOOK_SECRET (from Stripe webhook setup)

# 4. Initialize the database
npx prisma db push

# 5. Start the development server
npm run dev
```

Visit `http://localhost:3000` to see your SaaS in action!

---

## 🛠 Tech Stack

### Core
- **Framework**: [Next.js 15](https://nextjs.org/) - React framework with App Router
- **Language**: [TypeScript 5](https://www.typescriptlang.org/) - Type-safe JavaScript
- **Styling**: [Tailwind CSS 4](https://tailwindcss.com/) - Utility-first CSS framework
- **Components**: [shadcn/ui](https://ui.shadcn.com/) - Beautiful, accessible components

### Backend
- **API**: Next.js Route Handlers & Server Actions
- **Database**: [Prisma ORM](https://www.prisma.io/) - Type-safe database access
- **Dev DB**: SQLite (included)
- **Prod DB**: PostgreSQL (recommended, easy switch)

### Authentication
- **Provider**: [NextAuth.js v5](https://authjs.org/) - Complete auth solution
- **Credentials**: Email/Password with secure hashing
- **OAuth**: GitHub & Google providers pre-configured

### Payments
- **Payment**: [Stripe](https://stripe.com/) - Industry-leading payment processor
- **Webhooks**: Automated subscription status updates

### Development
- **Linting**: ESLint + Prettier
- **Git Hooks**: Husky + lint-staged
- **Package Manager**: npm (works with yarn/pnpm too)

---

## 📁 What You Get

```
saaskit/
├── app/                          # Next.js App Router
│   ├── (auth)/                   # Auth routes (login, signup)
│   ├── (dashboard)/              # Dashboard pages
│   │   ├── billing/             # Billing & subscription
│   │   └── settings/            # User settings
│   ├── api/                      # API routes & webhooks
│   │   ├── auth/                # NextAuth endpoints
│   │   └── stripe/              # Stripe webhooks
│   ├── layout.tsx               # Root layout with providers
│   └── page.tsx                 # Landing page
├── components/                   # React components
│   ├── ui/                      # shadcn/ui components
│   └── dashboard/               # Dashboard-specific components
├── lib/                         # Utilities & configurations
│   ├── auth.ts                  # NextAuth configuration
│   ├── stripe.ts                # Stripe client setup
│   └── utils.ts                 # Helper functions
├── prisma/
│   ├── schema.prisma            # Database schema
│   └── seed.ts                  # Database seeding
├── public/                      # Static assets
├── .env.example                # Environment variables template
├── .eslintrc.json              # ESLint configuration
├── next.config.ts              # Next.js configuration
├── tailwind.config.ts          # Tailwind CSS configuration
├── tsconfig.json               # TypeScript configuration
└── README.md                   # This file
```

### Pre-Built Pages
- **Landing Page** - Professional marketing page
- **Login/Signup** - Auth pages with multiple providers
- **Dashboard** - User dashboard with subscription info
- **Billing** - Manage subscriptions, update payment method
- **Settings** - Profile and account settings
- **API Routes** - Ready-to-use backend endpoints

### Database Schema (Prisma)
- User model with authentication
- Account model (OAuth providers)
- Session model
- Subscription model (Stripe integration)
- Customer model (Stripe customer data)

---

## 🔐 Environment Variables

Create a `.env` file from `.env.example`:

```bash
# Application
NEXT_PUBLIC_APP_URL=http://localhost:3000

# NextAuth
NEXTAUTH_SECRET=your-secret-key-here
NEXTAUTH_URL=http://localhost:3000

# OAuth Providers (optional but recommended)
GITHUB_CLIENT_ID=your-github-client-id
GITHUB_CLIENT_SECRET=your-github-client-secret
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret

# Stripe
STRIPE_SECRET_KEY=sk_test_...
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...

# Database (SQLite for development)
DATABASE_URL="file:./dev.db"
```

---

## ❓ FAQ

### Can I customize the design?

Absolutely! SaaSKit uses Tailwind CSS and shadcn/ui components that are fully customizable. You can modify colors, spacing, typography, and any visual aspect to match your brand.

### Is this suitable for production?

Yes! SaaSKit is built with production best practices. Simply switch the database from SQLite to PostgreSQL, add your production API keys, and deploy to Vercel, Netlify, or any Node.js hosting.

### Do I need a Stripe account?

Yes, if you want to accept payments. You can sign up for free on [stripe.com](https://stripe.com/), and you won't be charged until you make your first sale.

### Can I use different OAuth providers?

Of course! NextAuth supports [50+ providers](https://authjs.dev/getting-started/adapters/official-providers). You can add them in `lib/auth.ts`.

### What about deployment?

SaaSKit is optimized for [Vercel](https://vercel.com/) but works on any platform that supports Next.js. Just set your environment variables and run `npm run build`.

### Can I get support?

Yes! While this is a starter kit, you can reach out through the GitHub Issues or the support email from your purchase. The code is well-documented for easy customization.

### Is this a template or a full application?

It's a production-ready starter kit with all the boilerplate you need. You'll need to add your unique product features and business logic, but the foundation is solid.

### What if I find a bug?

Please open an issue on GitHub with details. I actively maintain this project and appreciate feedback!

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

You can use SaaSKit for personal and commercial projects.

---

## 🌟 Built With

Made with ❤️ for indie hackers and developers who want to ship fast.

---

## 🤝 Acknowledgments

- [Next.js](https://nextjs.org/) - The React framework
- [shadcn/ui](https://ui.shadcn.com/) - Beautiful components
- [Tailwind CSS](https://tailwindcss.com/) - Utility-first CSS
- [Prisma](https://www.prisma.io/) - Next-generation ORM
- [NextAuth.js](https://authjs.org/) - Complete auth solution
- [Stripe](https://stripe.com/) - Payment infrastructure

---

**[SaaSKit]** - Ship your SaaS in days, not months. ⚡
