import Link from "next/link";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Button } from "@/components/ui/button";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="container mx-auto px-4 py-20">
        <div className="mx-auto max-w-3xl">
          <h1 className="mb-6 text-4xl font-bold tracking-tight">About SaaSKit</h1>

          <div className="prose dark:prose-invert max-w-none space-y-6">
            <p className="text-lg text-gray-600 dark:text-gray-400">
              SaaSKit is a production-ready Next.js starter kit designed to help developers
              launch their SaaS products faster. Instead of spending weeks setting up
              authentication, payments, and infrastructure, focus on what matters — building
              your product.
            </p>

            <div className="rounded-lg bg-muted/50 p-6">
              <h2 className="text-xl font-semibold mb-4">Our Mission</h2>
              <p className="text-muted-foreground">
                We believe that great ideas shouldn&apos;t be held back by boilerplate work.
                SaaSKit provides a solid foundation so you can go from idea to launch in days,
                not months. Every feature is thoughtfully implemented following best practices,
                so you can ship with confidence.
              </p>
            </div>

            <div className="rounded-lg border p-6">
              <h2 className="text-xl font-semibold mb-4">What&apos;s Included</h2>
              <ul className="space-y-2 text-muted-foreground">
                <li>Next.js 15 with App Router and Server Components</li>
                <li>Authentication system with email/password support</li>
                <li>Stripe payment integration for subscriptions</li>
                <li>Prisma ORM with SQLite and PostgreSQL support</li>
                <li>Dark mode with next-themes</li>
                <li>Responsive UI with Tailwind CSS and shadcn/ui</li>
                <li>Dashboard with analytics and settings</li>
                <li>API key management</li>
                <li>Billing and subscription management</li>
              </ul>
            </div>

            <div className="rounded-lg border p-6">
              <h2 className="text-xl font-semibold mb-4">Open Source</h2>
              <p className="text-muted-foreground">
                SaaSKit is open source and available under the MIT license. You can use it
                for personal projects, client work, or commercial products. Contributions
                and feedback are always welcome!
              </p>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <Button asChild size="lg">
              <Link href="https://github.com/bill1118qq/saaskit">
                Star on GitHub
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/docs">Read the Docs</Link>
            </Button>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
