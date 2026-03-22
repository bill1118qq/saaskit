import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="container mx-auto px-4 py-20">
        <div className="mx-auto max-w-3xl">
          <h1 className="mb-6 text-4xl font-bold tracking-tight">Terms of Service</h1>
          <p className="mb-8 text-sm text-muted-foreground">Last updated: March 22, 2024</p>

          <div className="prose dark:prose-invert max-w-none space-y-6">
            <section>
              <h2 className="text-xl font-semibold mb-3">License</h2>
              <p className="text-muted-foreground">
                SaaSKit is released under the MIT License. You are free to use, modify, and
                distribute this software for personal and commercial purposes. See the LICENSE
                file in the repository for full details.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold mb-3">No Warranty</h2>
              <p className="text-muted-foreground">
                This software is provided &quot;as is&quot; without warranty of any kind, express or
                implied. The authors shall not be liable for any claims, damages, or other liability
                arising from the use of this software.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold mb-3">Usage</h2>
              <p className="text-muted-foreground">
                You may use SaaSKit as a foundation for your own projects. You are responsible
                for ensuring that your use of the software complies with applicable laws and
                regulations.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold mb-3">Contributions</h2>
              <p className="text-muted-foreground">
                Contributions to this project are welcome and will be reviewed by the maintainers.
                By contributing, you agree that your contributions will be licensed under the MIT License.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold mb-3">Contact</h2>
              <p className="text-muted-foreground">
                If you have any questions about these terms, please open an issue on our{" "}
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
