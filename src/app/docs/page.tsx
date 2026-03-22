import Link from "next/link";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Button } from "@/components/ui/button";
import {
  BookOpen,
  Rocket,
  Lock,
  CreditCard,
  Database,
  Code2,
  Palette,
  Terminal,
} from "lucide-react";

const docs = [
  {
    icon: Rocket,
    title: "Getting Started",
    description: "Set up your development environment and create your first project.",
    href: "https://github.com/bill1118qq/saaskit",
  },
  {
    icon: Lock,
    title: "Authentication",
    description: "Implement user authentication with email/password and OAuth providers.",
    href: "https://github.com/bill1118qq/saaskit",
  },
  {
    icon: CreditCard,
    title: "Payments",
    description: "Integrate Stripe for subscriptions, one-time payments, and billing portals.",
    href: "https://github.com/bill1118qq/saaskit",
  },
  {
    icon: Database,
    title: "Database",
    description: "Configure Prisma ORM, run migrations, and manage your data models.",
    href: "https://github.com/bill1118qq/saaskit",
  },
  {
    icon: Code2,
    title: "API Reference",
    description: "Complete API documentation for all available endpoints.",
    href: "https://github.com/bill1118qq/saaskit",
  },
  {
    icon: Palette,
    title: "UI Components",
    description: "Customize the built-in UI components and theme to match your brand.",
    href: "https://github.com/bill1118qq/saaskit",
  },
  {
    icon: Terminal,
    title: "CLI Commands",
    description: "Useful CLI commands for development, building, and deployment.",
    href: "https://github.com/bill1118qq/saaskit",
  },
  {
    icon: BookOpen,
    title: "Deployment",
    description: "Deploy to Vercel, AWS, or your preferred hosting platform.",
    href: "https://github.com/bill1118qq/saaskit",
  },
];

export default function DocsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="container mx-auto px-4 py-20">
        <div className="mx-auto max-w-4xl">
          <div className="mb-12 text-center">
            <h1 className="mb-4 text-4xl font-bold tracking-tight text-gray-900 dark:text-gray-50 sm:text-5xl">
              Documentation
            </h1>
            <p className="text-lg text-gray-600 dark:text-gray-400">
              Everything you need to know about setting up, customizing, and deploying SaaSKit.
            </p>
          </div>

          <div className="mb-12 rounded-lg bg-muted/50 p-6">
            <h2 className="mb-4 text-lg font-semibold">Quick Start</h2>
            <div className="space-y-4">
              <div className="rounded-md bg-background p-4">
                <code className="text-sm">
                  <span className="text-green-600"># Clone the repository</span>
                  <br />
                  <span className="text-blue-600">git clone</span>{" "}
                  https://github.com/bill1118qq/saaskit.git
                  <br />
                  <span className="text-blue-600">cd</span> saaskit
                  <br />
                  <br />
                  <span className="text-green-600"># Install dependencies</span>
                  <br />
                  <span className="text-blue-600">npm install</span>
                  <br />
                  <br />
                  <span className="text-green-600"># Set up environment variables</span>
                  <br />
                  <span className="text-blue-600">cp</span> .env.example .env
                  <br />
                  <br />
                  <span className="text-green-600"># Run the development server</span>
                  <br />
                  <span className="text-blue-600">npm run dev</span>
                </code>
              </div>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {docs.map((doc) => (
              <Link key={doc.title} href={doc.href} className="group">
                <div className="rounded-lg border p-6 transition-colors hover:bg-muted/50">
                  <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                    <doc.icon className="h-5 w-5 text-primary" />
                  </div>
                  <h3 className="mb-2 text-lg font-semibold group-hover:text-primary transition-colors">
                    {doc.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {doc.description}
                  </p>
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-12 text-center">
            <p className="text-sm text-muted-foreground mb-4">
              Need more help? Check the README on GitHub or open an issue.
            </p>
            <Button asChild>
              <Link href="https://github.com/bill1118qq/saaskit">
                View on GitHub
              </Link>
            </Button>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
