import { Metadata } from "next"
import Link from "next/link"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export const metadata: Metadata = {
  title: "Privacy Policy | Tesla Energy Institute",
  description: "Learn how Tesla Energy Institute collects, uses, and protects your personal information.",
}

export default function PrivacyPage() {
  return (
    <>
      <Navigation />
      <main className="pt-20">
        <section className="py-24 lg:py-32">
          <div className="max-w-3xl mx-auto px-6 lg:px-8">
            <p className="text-sm tracking-[0.2em] uppercase text-muted-foreground mb-6">
              Legal
            </p>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground leading-[1.1] mb-8">
              Privacy Policy
            </h1>
            <p className="text-muted-foreground mb-12">
              Last updated: April 1, 2026
            </p>

            <div className="prose prose-gray max-w-none">
              <div className="space-y-12">
                <section>
                  <h2 className="text-xl font-medium mb-4">1. Information We Collect</h2>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    Tesla Energy Institute (&quot;we,&quot; &quot;our,&quot; or &quot;the Institute&quot;) collects information 
                    you provide directly to us, including:
                  </p>
                  <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                    <li>Name, email address, and contact information when you apply, register, or contact us</li>
                    <li>Payment information when you make purchases or donations</li>
                    <li>Academic and professional background when you apply to our programs</li>
                    <li>Usage data and analytics when you interact with our website</li>
                  </ul>
                </section>

                <section>
                  <h2 className="text-xl font-medium mb-4">2. How We Use Your Information</h2>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    We use the information we collect to:
                  </p>
                  <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                    <li>Process applications and manage program enrollment</li>
                    <li>Process transactions and send related information</li>
                    <li>Send administrative communications about your account</li>
                    <li>Respond to your inquiries and provide customer support</li>
                    <li>Improve our website and services</li>
                    <li>Comply with legal obligations</li>
                  </ul>
                </section>

                <section>
                  <h2 className="text-xl font-medium mb-4">3. Information Sharing</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    We do not sell, trade, or otherwise transfer your personal information to third parties 
                    except as described in this policy. We may share information with service providers who 
                    assist us in operating our website, conducting our business, or serving our users, 
                    so long as those parties agree to keep this information confidential.
                  </p>
                </section>

                <section>
                  <h2 className="text-xl font-medium mb-4">4. Data Security</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    We implement a variety of security measures to maintain the safety of your personal 
                    information. All sensitive information is transmitted via Secure Socket Layer (SSL) 
                    technology and encrypted in our database. Access to personal information is restricted 
                    to employees who need it to perform their job functions.
                  </p>
                </section>

                <section>
                  <h2 className="text-xl font-medium mb-4">5. Cookies and Tracking</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    Our website uses cookies to enhance your experience, analyze site usage, and assist 
                    in our marketing efforts. You can choose to disable cookies through your browser 
                    settings, though this may affect certain features of our website.
                  </p>
                </section>

                <section>
                  <h2 className="text-xl font-medium mb-4">6. Your Rights</h2>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    You have the right to:
                  </p>
                  <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                    <li>Access the personal information we hold about you</li>
                    <li>Request correction of inaccurate information</li>
                    <li>Request deletion of your personal information</li>
                    <li>Opt out of marketing communications</li>
                  </ul>
                </section>

                <section>
                  <h2 className="text-xl font-medium mb-4">7. Contact Us</h2>
                  <p className="text-muted-foreground leading-relaxed mb-6">
                    If you have questions about this Privacy Policy or wish to exercise your rights, 
                    please connect with us.
                  </p>
                  <Link href="/contact">
                    <Button>
                      Connect
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </Link>
                </section>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
