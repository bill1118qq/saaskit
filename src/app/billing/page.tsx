"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Check, ArrowRight } from "lucide-react";
import DashboardSidebar from "@/components/layout/dashboard-sidebar";
import { useAuth } from "@/lib/auth-context";
import Link from "next/link";

const currentPlan = {
  name: "Free",
  price: "$0",
  status: "active" as const,
  nextBilling: null,
  features: ["3 projects", "100 API calls/month", "Community support", "Basic analytics"],
};

const proFeatures = [
  "Unlimited projects",
  "10,000 API calls/month",
  "Priority support",
  "Advanced analytics",
  "Custom domains",
  "API access",
  "Team collaboration",
  "Export reports",
];

export default function BillingPage() {
  const { user, status } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/auth/signin");
    }
  }, [status, router]);

  if (status === "loading" || !user) {
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-background">
      <DashboardSidebar />

      <main className="flex-1 p-4 md:p-8">
        <div className="mx-auto max-w-4xl space-y-8">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Billing</h1>
            <p className="text-muted-foreground">
              Manage your subscription, payment methods, and billing history.
            </p>
          </div>

          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Current Plan</CardTitle>
                  <CardDescription>
                    {currentPlan.nextBilling
                      ? `Next billing on ${currentPlan.nextBilling}`
                      : "Free plan - upgrade anytime"}
                  </CardDescription>
                </div>
                <Badge variant="secondary" className="capitalize">
                  {currentPlan.status}
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="rounded-lg border p-6">
                <div className="flex items-baseline justify-between">
                  <div>
                    <h3 className="text-2xl font-bold">{currentPlan.name}</h3>
                    <p className="text-4xl font-bold text-primary mt-2">
                      {currentPlan.price}
                      <span className="text-lg font-normal text-muted-foreground">
                        {currentPlan.name === "Free" ? "/forever" : "/month"}
                      </span>
                    </p>
                  </div>
                </div>
                <ul className="mt-6 space-y-2">
                  {currentPlan.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2 text-sm">
                      <Check className="h-4 w-4 text-green-500" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Upgrade to Pro</CardTitle>
              <CardDescription>
                Get unlimited features and priority support for $29/month.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="rounded-lg border p-6">
                <div className="flex items-baseline justify-between">
                  <div>
                    <h3 className="text-2xl font-bold">Pro</h3>
                    <p className="text-4xl font-bold text-primary mt-2">
                      $29<span className="text-lg font-normal text-muted-foreground">/month</span>
                    </p>
                  </div>
                  <Button asChild>
                    <Link href="/pricing">
                      Upgrade
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </div>
                <ul className="mt-6 space-y-2">
                  {proFeatures.map((feature) => (
                    <li key={feature} className="flex items-center gap-2 text-sm">
                      <Check className="h-4 w-4 text-green-500" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Billing History</CardTitle>
              <CardDescription>
                Your recent invoices and payment history.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="rounded-lg border">
                <div className="p-6 text-center text-sm text-muted-foreground">
                  <p>No billing history yet.</p>
                  <p className="mt-1">Upgrade to Pro to start your subscription.</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
