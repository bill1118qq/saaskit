import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="container mx-auto px-4 py-20">
        <div className="mx-auto max-w-3xl">
          <h1 className="mb-6 text-4xl font-bold tracking-tight">Privacy Policy</h1>
          <p className="mb-8 text-sm text-muted-foreground">Last updated: March 22, 2024</p>

          <div className="prose dark:prose-invert max-w-none space-y-6">
            <section>
              <h2 className="text-xl font-semibold mb-3">Information We Collect</h2>
              <p className="text-muted-foreground">
                SaaSKit is a developer tool and starter kit. When you use the demo application,
                we collect minimal information: your name and email address if you choose to
                sign up. We do not collect any personal data without your explicit consent.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold mb-3">How We Use Your Information</h2>
              <p className="text-muted-foreground">
                Any information you provide is used solely for the purpose of demonstrating the
                application&apos;s features. We do not sell, share, or distribute your personal
                information to third parties.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold mb-3">Data Storage</h2>
              <p className="text-muted-foreground">
                In the demo mode, your data is stored locally in your browser using localStorage.
                No data is transmitted to any external servers beyond what is necessary for the
                application to function.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold mb-3">Cookies</h2>
              <p className="text-muted-foreground">
                The application may use cookies for authentication sessions and theme preferences.
                These are essential for the application to function properly and cannot be disabled.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold mb-3">Third-Party Services</h2>
              <p className="text-muted-foreground">
                The application integrates with third-party services like Stripe for payment processing
                and OAuth providers for authentication. These services have their own privacy policies
                which you should review before use.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold mb-3">Contact</h2>
              <p className="text-muted-foreground">
                If you have any questions about this privacy policy, please open an issue on our{" "}
                <a href="https://github.com/bill1118qq/saaskit" className="text-primary hover:underline">
                  GitHub repository
                </a>.
              </p>
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
