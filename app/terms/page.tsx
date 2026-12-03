import { Metadata } from "next"
import Link from "next/link"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export const metadata: Metadata = {
  title: "Terms of Use | Tesla Energy Institute",
  description: "Terms and conditions governing your use of Tesla Energy Institute services and website.",
}

export default function TermsPage() {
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
              Terms of Use
            </h1>
            <p className="text-muted-foreground mb-12">
              Last updated: April 1, 2026
            </p>

            <div className="prose prose-gray max-w-none">
              <div className="space-y-12">
                <section>
                  <h2 className="text-xl font-medium mb-4">1. Acceptance of Terms</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    By accessing and using the Tesla Energy Institute website and services, you accept 
                    and agree to be bound by these Terms of Use. If you do not agree to these terms, 
                    please do not use our services.
                  </p>
                </section>

                <section>
                  <h2 className="text-xl font-medium mb-4">2. Use of Services</h2>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    You agree to use our services only for lawful purposes and in accordance with these 
                    Terms. You agree not to:
                  </p>
                  <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                    <li>Use our services in any way that violates applicable laws or regulations</li>
                    <li>Attempt to interfere with the proper functioning of the website</li>
                    <li>Use automated systems to access the website without permission</li>
                    <li>Impersonate any person or entity</li>
                    <li>Collect personal information of other users without consent</li>
                  </ul>
                </section>

                <section>
                  <h2 className="text-xl font-medium mb-4">3. Intellectual Property</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    All content on this website, including but not limited to text, graphics, logos, 
                    images, and software, is the property of Tesla Energy Institute or its content 
                    suppliers and is protected by intellectual property laws. You may not reproduce, 
                    distribute, or create derivative works without our express written permission.
                  </p>
                </section>

                <section>
                  <h2 className="text-xl font-medium mb-4">4. User Accounts</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    When you create an account, you are responsible for maintaining the confidentiality 
                    of your credentials and for all activities under your account. You agree to notify 
                    us immediately of any unauthorized access to your account.
                  </p>
                </section>

                <section>
                  <h2 className="text-xl font-medium mb-4">5. Purchases and Payments</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    All purchases through our website are subject to product availability. We reserve 
                    the right to refuse or cancel orders at any time. Prices are subject to change 
                    without notice. Payment must be received prior to the acceptance of an order.
                  </p>
                </section>

                <section>
                  <h2 className="text-xl font-medium mb-4">6. Course and Program Terms</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    Enrollment in our courses and programs is subject to acceptance and availability. 
                    Course materials are for personal, non-commercial use only. Sharing of access 
                    credentials or course materials is prohibited. Refund policies vary by program 
                    and will be communicated at the time of enrollment.
                  </p>
                </section>

                <section>
                  <h2 className="text-xl font-medium mb-4">7. Disclaimer of Warranties</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    Our services are provided &quot;as is&quot; without any warranties, express or implied. 
                    We do not warrant that the website will be uninterrupted, error-free, or free 
                    of viruses or other harmful components.
                  </p>
                </section>

                <section>
                  <h2 className="text-xl font-medium mb-4">8. Limitation of Liability</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    To the fullest extent permitted by law, Tesla Energy Institute shall not be 
                    liable for any indirect, incidental, special, consequential, or punitive damages 
                    arising out of your use of our services.
                  </p>
                </section>

                <section>
                  <h2 className="text-xl font-medium mb-4">9. Changes to Terms</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    We reserve the right to modify these Terms at any time. Changes will be effective 
                    immediately upon posting to the website. Your continued use of our services 
                    constitutes acceptance of the modified Terms.
                  </p>
                </section>

                <section>
                  <h2 className="text-xl font-medium mb-4">10. Contact Information</h2>
                  <p className="text-muted-foreground leading-relaxed mb-6">
                    For questions about these Terms, please connect with us.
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
