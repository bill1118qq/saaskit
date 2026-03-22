"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Rocket,
  Lock,
  CreditCard,
  Database,
  Moon,
  Smartphone,
  Check,
} from "lucide-react";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";

export default function LandingPage() {
  const features = [
    {
      icon: Rocket,
      title: "Next.js 14 App Router",
      description: "Built with the latest Next.js features including Server Components, streaming, and optimized performance.",
    },
    {
      icon: Lock,
      title: "Authentication",
      description: "Complete auth system with NextAuth.js, OAuth providers (Google, GitHub), and email/password support.",
    },
    {
      icon: CreditCard,
      title: "Stripe Payments",
      description: "Integrated Stripe checkout for subscriptions with customer portal for managing plans.",
    },
    {
      icon: Database,
      title: "Database",
      description: "Type-safe database access with Prisma ORM, migrations, and SQLite/PostgreSQL support.",
    },
    {
      icon: Moon,
      title: "Dark Mode",
      description: "Beautiful dark mode support with automatic theme switching using next-themes.",
    },
    {
      icon: Smartphone,
      title: "Responsive Design",
      description: "Mobile-first design with Tailwind CSS, ensuring your app looks great on all devices.",
    },
  ];

  const pricingFeatures = [
    "Unlimited projects",
    "Priority support",
    "Advanced analytics",
    "Custom domains",
    "API access",
    "Team collaboration",
    "Export reports",
  ];

  return (
    <div className="min-h-screen bg-white dark:bg-gray-950">
      <Navbar />

      <main>
        {/* Hero Section */}
        <section className="container mx-auto px-4 py-20 md:py-32">
          <div className="mx-auto max-w-4xl text-center">
            <h1 className="mb-6 text-4xl font-bold tracking-tight text-gray-900 dark:text-gray-50 sm:text-5xl md:text-6xl">
              Ship Your SaaS in{" "}
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Days, Not Months
              </span>
            </h1>
            <p className="mb-8 text-lg text-gray-600 dark:text-gray-400 md:text-xl">
              A production-ready Next.js starter with authentication, payments,
              database, and everything you need to launch.
            </p>
            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button asChild size="lg" className="w-full sm:w-auto">
                <Link href="/auth/signup">Get Started</Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="w-full sm:w-auto"
              >
                <Link href="/dashboard">Live Demo</Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="container mx-auto px-4 py-20">
          <div className="mx-auto max-w-6xl">
            <div className="mb-12 text-center">
              <h2 className="mb-4 text-3xl font-bold text-gray-900 dark:text-gray-50 sm:text-4xl">
                Everything You Need
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-400">
                Built with modern technologies and best practices
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {features.map((feature, index) => (
                <Card
                  key={index}
                  className="transition-shadow hover:shadow-lg"
                >
                  <CardHeader>
                    <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-blue-100 dark:bg-blue-900/30">
                      <feature.icon className="h-6 w-6 text-blue-600 dark:text-blue-500" />
                    </div>
                    <CardTitle className="text-xl">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-base">
                      {feature.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing Section */}
        <section className="bg-gray-50 dark:bg-gray-900">
          <div className="container mx-auto px-4 py-20">
            <div className="mx-auto max-w-6xl">
              <div className="mb-12 text-center">
                <h2 className="mb-4 text-3xl font-bold text-gray-900 dark:text-gray-50 sm:text-4xl">
                  Simple, Transparent Pricing
                </h2>
                <p className="text-lg text-gray-600 dark:text-gray-400">
                  Start building your SaaS today
                </p>
              </div>

              <div className="mx-auto max-w-md">
                <Card className="relative overflow-hidden">
                  <div className="absolute top-0 left-0 right-0 bg-gradient-to-r from-blue-600 to-purple-600 p-2 text-center text-sm font-medium text-white">
                    Most Popular
                  </div>
                  <CardHeader className="pt-12">
                    <CardTitle className="text-2xl">Pro</CardTitle>
                    <div className="mt-4">
                      <span className="text-4xl font-bold text-gray-900 dark:text-gray-50">
                        $29
                      </span>
                      <span className="text-gray-600 dark:text-gray-400">
                        /month
                      </span>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <ul className="space-y-3">
                      {pricingFeatures.map((feature, index) => (
                        <li key={index} className="flex items-start gap-3">
                          <div className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-green-100 dark:bg-green-900/30">
                            <Check className="h-3 w-3 text-green-600 dark:text-green-500" />
                          </div>
                          <span className="text-gray-700 dark:text-gray-300">
                            {feature}
                          </span>
                        </li>
                      ))}
                    </ul>
                    <Button asChild className="w-full" size="lg">
                      <Link href="/auth/signup">Get Started</Link>
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="container mx-auto px-4 py-20">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="mb-4 text-3xl font-bold text-gray-900 dark:text-gray-50 sm:text-4xl">
              Ready to Launch?
            </h2>
            <p className="mb-8 text-lg text-gray-600 dark:text-gray-400">
              Start building your SaaS today with our production-ready starter kit.
            </p>
            <Button asChild size="lg" className="w-full sm:w-auto">
              <Link href="/auth/signup">Get Started Now</Link>
            </Button>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
