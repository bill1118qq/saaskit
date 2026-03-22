import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Badge } from "@/components/ui/badge";

const changelog = [
  {
    version: "1.0.0",
    date: "2024-03-22",
    type: "major" as const,
    changes: [
      "Initial release of SaaSKit",
      "Next.js 15 App Router with TypeScript",
      "Authentication with email/password",
      "Stripe payment integration",
      "Prisma ORM with SQLite/PostgreSQL",
      "Dark mode support with next-themes",
      "Responsive design with Tailwind CSS + shadcn/ui",
      "Dashboard with analytics overview",
      "Settings page with profile management",
      "API key management",
      "Billing and subscription management",
    ],
  },
];

export default function ChangelogPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="container mx-auto px-4 py-20">
        <div className="mx-auto max-w-3xl">
          <h1 className="mb-4 text-4xl font-bold tracking-tight">Changelog</h1>
          <p className="mb-12 text-lg text-muted-foreground">
            Stay up to date with the latest improvements and bug fixes.
          </p>

          <div className="space-y-8">
            {changelog.map((entry) => (
              <div key={entry.version} className="relative pl-8 pb-8 border-l-2 last:pb-0">
                <div className="absolute -left-[9px] top-0 h-4 w-4 rounded-full border-2 border-primary bg-background" />
                <div className="flex items-center gap-3 mb-4">
                  <h2 className="text-xl font-bold">v{entry.version}</h2>
                  <Badge variant="secondary">{entry.date}</Badge>
                  {entry.type === "major" && (
                    <Badge className="bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400">
                      Major Release
                    </Badge>
                  )}
                </div>
                <ul className="space-y-2">
                  {entry.changes.map((change) => (
                    <li key={change} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-green-500" />
                      {change}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-12 rounded-lg border p-6 text-center">
            <p className="text-sm text-muted-foreground">
              Want to see what&apos;s coming next? Check out the{" "}
              <a href="https://github.com/bill1118qq/saaskit" className="text-primary hover:underline">
                GitHub repository
              </a>{" "}
              for the latest development updates.
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
