import { Check } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import Link from "next/link";

const plans = [
  {
    name: "Free",
    price: "$0",
    period: "forever",
    description: "Perfect for getting started and prototyping your SaaS.",
    features: [
      "Up to 3 projects",
      "100 API calls/month",
      "Community support",
      "Basic analytics",
      "1 team member",
    ],
    cta: "Get Started",
    href: "/auth/signup",
    popular: false,
  },
  {
    name: "Pro",
    price: "$29",
    period: "/month",
    description: "For growing teams that need more power and features.",
    features: [
      "Unlimited projects",
      "10,000 API calls/month",
      "Priority support",
      "Advanced analytics",
      "Custom domains",
      "API access",
      "Team collaboration",
      "Export reports",
    ],
    cta: "Start Free Trial",
    href: "/auth/signup",
    popular: true,
  },
  {
    name: "Enterprise",
    price: "$99",
    period: "/month",
    description: "For large organizations with advanced requirements.",
    features: [
      "Everything in Pro",
      "Unlimited API calls",
      "Dedicated support",
      "Custom integrations",
      "SLA guarantee",
      "SSO / SAML",
      "Audit logs",
      "Custom contracts",
    ],
    cta: "Contact Sales",
    href: "/about",
    popular: false,
  },
];

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main>
        <section className="container mx-auto px-4 py-20 md:py-32">
          <div className="mx-auto max-w-4xl text-center">
            <h1 className="mb-6 text-4xl font-bold tracking-tight text-gray-900 dark:text-gray-50 sm:text-5xl">
              Simple, Transparent Pricing
            </h1>
            <p className="mb-8 text-lg text-gray-600 dark:text-gray-400 md:text-xl">
              Start for free. Upgrade when you&apos;re ready to scale.
            </p>
            <p className="text-sm text-muted-foreground">
              All plans include a 14-day free trial. No credit card required.
            </p>
          </div>
        </section>

        <section className="container mx-auto px-4 pb-20">
          <div className="mx-auto max-w-6xl">
            <div className="grid gap-8 md:grid-cols-3">
              {plans.map((plan) => (
                <Card
                  key={plan.name}
                  className={`relative flex flex-col ${
                    plan.popular
                      ? "border-primary shadow-lg scale-105"
                      : ""
                  }`}
                >
                  {plan.popular && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                      <Badge className="bg-primary text-primary-foreground">
                        Most Popular
                      </Badge>
                    </div>
                  )}
                  <CardHeader className="pt-12 text-center">
                    <CardTitle className="text-2xl">{plan.name}</CardTitle>
                    <p className="text-sm text-muted-foreground">
                      {plan.description}
                    </p>
                    <div className="mt-4">
                      <span className="text-4xl font-bold text-gray-900 dark:text-gray-50">
                        {plan.price}
                      </span>
                      <span className="text-gray-600 dark:text-gray-400">
                        {plan.period}
                      </span>
                    </div>
                  </CardHeader>
                  <CardContent className="flex flex-1 flex-col">
                    <ul className="mb-8 flex-1 space-y-3">
                      {plan.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-3">
                          <div className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-green-100 dark:bg-green-900/30">
                            <Check className="h-3 w-3 text-green-600 dark:text-green-500" />
                          </div>
                          <span className="text-gray-700 dark:text-gray-300">
                            {feature}
                          </span>
                        </li>
                      ))}
                    </ul>
                    <Button
                      asChild
                      className="w-full"
                      size="lg"
                      variant={plan.popular ? "default" : "outline"}
                    >
                      <Link href={plan.href}>{plan.cta}</Link>
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-muted/50">
          <div className="container mx-auto px-4 py-20">
            <div className="mx-auto max-w-3xl text-center">
              <h2 className="mb-4 text-3xl font-bold">Frequently Asked Questions</h2>
              <div className="mt-8 space-y-6 text-left">
                <div>
                  <h3 className="mb-2 font-semibold">Can I switch plans later?</h3>
                  <p className="text-sm text-muted-foreground">
                    Yes, you can upgrade or downgrade your plan at any time. Changes take effect immediately.
                  </p>
                </div>
                <div>
                  <h3 className="mb-2 font-semibold">Is there a free trial?</h3>
                  <p className="text-sm text-muted-foreground">
                    Yes, all paid plans come with a 14-day free trial. No credit card required to start.
                  </p>
                </div>
                <div>
                  <h3 className="mb-2 font-semibold">What happens when I exceed my API limits?</h3>
                  <p className="text-sm text-muted-foreground">
                    We&apos;ll notify you before you hit the limit. You can upgrade your plan at any time to get more API calls.
                  </p>
                </div>
                <div>
                  <h3 className="mb-2 font-semibold">Can I cancel anytime?</h3>
                  <p className="text-sm text-muted-foreground">
                    Absolutely. Cancel anytime with no penalties. You&apos;ll keep access until the end of your billing period.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
