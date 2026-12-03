import { Metadata } from "next"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { ContactForm } from "@/components/contact-form"

export const metadata: Metadata = {
  title: "Contact | Tesla Energy Institute",
  description: "Get in touch with Tesla Energy Institute. We are here to answer your questions about our research, programs, and partnership opportunities.",
}

export default function ContactPage() {
  return (
    <>
      <Navigation />
      <main className="pt-20 font-sans">
        {/* Contact Section */}
        <section className="py-24 lg:py-32">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
              {/* Left Column - Info */}
              <div>
                <p className="text-sm tracking-[0.2em] uppercase text-primary mb-6">
                  Reach Out
                </p>
                <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground leading-[1.1] text-balance mb-8">
                  We&apos;d Love to Hear From You
                </h1>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Whether you have questions about our research initiatives, education programs, 
                  or partnership opportunities, our team is here to help. Reach out and 
                  let us guide you on your journey to energy innovation.
                </p>
              </div>

              {/* Right Column - Form */}
              <div className="bg-secondary border border-border p-8 lg:p-10">
                <h2 className="text-2xl font-bold text-foreground mb-8">Send Us a Message</h2>
                <ContactForm />
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
