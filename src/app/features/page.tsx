import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Rocket,
  Lock,
  CreditCard,
  Database,
  Moon,
  Smartphone,
  Shield,
  Zap,
  Globe,
  Palette,
  TestTube,
  Code2,
} from "lucide-react";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Button } from "@/components/ui/button";
import Link from "next/link";

const features = [
  {
    icon: Rocket,
    title: "Next.js 15 App Router",
    description: "Built with the latest Next.js features including Server Components, streaming, and optimized performance out of the box.",
    category: "Framework",
  },
  {
    icon: Lock,
    title: "Authentication",
    description: "Complete auth system with email/password login, session management, and secure token handling. Ready for OAuth providers.",
    category: "Auth",
  },
  {
    icon: CreditCard,
    title: "Stripe Payments",
    description: "Integrated Stripe checkout for subscriptions with customer portal, webhook handling, and plan management.",
    category: "Payments",
  },
  {
    icon: Database,
    title: "Prisma ORM",
    description: "Type-safe database access with Prisma ORM, migrations, and support for SQLite and PostgreSQL.",
    category: "Database",
  },
  {
    icon: Moon,
    title: "Dark Mode",
    description: "Beautiful dark mode support with automatic theme switching using next-themes. System preference detection included.",
    category: "UI",
  },
  {
    icon: Smartphone,
    title: "Responsive Design",
    description: "Mobile-first design with Tailwind CSS and shadcn/ui components, ensuring your app looks great on all devices.",
    category: "UI",
  },
  {
    icon: Shield,
    title: "TypeScript",
    description: "Full TypeScript support with strict type checking, providing better developer experience and fewer runtime errors.",
    category: "DX",
  },
  {
    icon: Zap,
    title: "API Routes",
    description: "Pre-built API routes for authentication, user management, billing webhooks, and more. Ready to extend.",
    category: "Backend",
  },
  {
    icon: Globe,
    title: "SEO Ready",
    description: "Built-in SEO optimization with meta tags, Open Graph support, and semantic HTML structure.",
    category: "Marketing",
  },
  {
    icon: Palette,
    title: "UI Components",
    description: "Pre-built UI components using shadcn/ui pattern with Tailwind CSS. Consistent, accessible, and customizable.",
    category: "UI",
  },
  {
    icon: TestTube,
    title: "Form Validation",
    description: "Server and client-side validation with Zod schemas. Secure input handling with clear error messages.",
    category: "DX",
  },
  {
    icon: Code2,
    title: "Developer Experience",
    description: "Clean code architecture, ESLint configuration, and well-organized file structure for easy customization.",
    category: "DX",
  },
];

export default function FeaturesPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main>
        <section className="container mx-auto px-4 py-20 md:py-32">
          <div className="mx-auto max-w-4xl text-center">
            <h1 className="mb-6 text-4xl font-bold tracking-tight text-gray-900 dark:text-gray-50 sm:text-5xl">
              Everything You Need
            </h1>
            <p className="mb-8 text-lg text-gray-600 dark:text-gray-400 md:text-xl">
              SaaSKit includes every feature you need to launch your SaaS product quickly and professionally.
            </p>
            <Button asChild size="lg">
              <Link href="https://github.com/bill1118qq/saaskit">
                View on GitHub
              </Link>
            </Button>
          </div>
        </section>

        <section className="container mx-auto px-4 pb-20">
          <div className="mx-auto max-w-6xl">
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {features.map((feature) => (
                <Card
                  key={feature.title}
                  className="transition-shadow hover:shadow-lg"
                >
                  <CardHeader>
                    <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-blue-100 dark:bg-blue-900/30">
                      <feature.icon className="h-6 w-6 text-blue-600 dark:text-blue-500" />
                    </div>
                    <div className="flex items-center gap-3">
                      <CardTitle className="text-xl">{feature.title}</CardTitle>
                      <span className="rounded-full bg-muted px-2 py-0.5 text-xs text-muted-foreground">
                        {feature.category}
                      </span>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600 dark:text-gray-400">
                      {feature.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-muted/50">
          <div className="container mx-auto px-4 py-20">
            <div className="mx-auto max-w-3xl text-center">
              <h2 className="mb-4 text-3xl font-bold">Ready to Get Started?</h2>
              <p className="mb-8 text-gray-600 dark:text-gray-400">
                Clone the repo, install dependencies, and start building your SaaS in minutes.
              </p>
              <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
                <Button asChild size="lg">
                  <Link href="/auth/signup">Get Started Free</Link>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <Link href="https://github.com/bill1118qq/saaskit">
                    Star on GitHub
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
