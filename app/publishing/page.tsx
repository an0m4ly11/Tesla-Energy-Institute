import { Metadata } from "next"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Book, Archive, Database } from "lucide-react"

export const metadata: Metadata = {
  title: "Vibration | Tesla Energy Institute",
  description: "Tesla Research & Patent Publishing Co. - Publications from Tesla Energy Institute including Power of Niagara and Tesla's Patents.",
}

const publications = [
  {
    id: "patent-compendiums",
    icon: Database,
    title: "Tesla Research & Patent Digital Archive Platform",
    category: "Patent Compendiums",
    description: "A comprehensive digital archive preserving Tesla's patents, and research materials for future generations of researchers and enthusiasts.",
  },
  {
    id: "teslas-patents",
    icon: Book,
    title: "Tesla's Patents",
    category: "Interpretation Series",
    description: "A comprehensive collection of Nikola Tesla's patents with detailed illustrations and explanations of his revolutionary inventions in electrical engineering.",
  },
  {
    id: "facsimile-editions",
    icon: Archive,
    title: "Facsimile Editions",
    category: "Facsimile Editions",
    description: "Exact replicas of original books and other historical documents. Go back in time and see how it was all recorded. Innovation that literally changed the world. Study or Research or Get your copy. TT",
  },
]

export default function PublishingPage() {
  return (
    <>
      <Navigation />
      <main className="pt-20 font-sans">
        {/* Hero Section */}
        <section className="py-24 lg:py-32 border-b border-border">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="max-w-3xl">
              <p className="text-sm tracking-[0.2em] uppercase text-primary mb-6 font-sans">
                Publishing
              </p>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-foreground leading-[1.1] text-balance mb-8">
                Tesla Research & Patent Publishing Co.
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed font-sans">
                Explore our collection dedicated to preserving and sharing Nikola Tesla&apos;s legacy, innovations, and contributions to science and engineering.
              </p>
            </div>
          </div>
        </section>

        {/* Tesla Research Press Section */}
        <section className="py-16 lg:py-20 bg-secondary border-b border-border">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="text-center">
              <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-foreground mb-4">
                Tesla Research Press
              </h2>
              <div className="flex flex-wrap justify-center items-center gap-4 text-lg text-muted-foreground">
                <span className="font-semibold text-foreground">Patent Compendiums</span>
                <span className="text-primary">—</span>
                <span className="font-semibold text-foreground">Interpretation Series</span>
                <span className="text-primary">—</span>
                <span className="font-semibold text-foreground">Facsimile Editions</span>
              </div>
            </div>
          </div>
        </section>

        {/* Publications Grid */}
        <section className="py-24 lg:py-32">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-border">
              {publications.map((pub) => (
                <article
                  key={pub.id}
                  className="bg-background p-8 lg:p-10 group hover:bg-secondary transition-colors"
                >
                  <div className="flex items-start justify-between mb-8">
                    <div className="p-3 border border-primary/20 bg-primary/5">
                      <pub.icon className="w-6 h-6 text-primary" />
                    </div>
                    <span className="text-xs tracking-wider uppercase px-3 py-1 border border-border text-muted-foreground font-sans">
                      {pub.category}
                    </span>
                  </div>

                  <h2 className="text-xl font-bold mb-4 text-foreground">
                    {pub.title}
                  </h2>
                  <p className="text-muted-foreground leading-relaxed font-sans mb-4">
                    {pub.description}
                  </p>
                  {pub.additionalText && (
                    <p className="text-sm text-muted-foreground/80 leading-relaxed font-sans italic">
                      {pub.additionalText}
                    </p>
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Power of Niagara Section */}
        <section className="py-16 lg:py-20 bg-secondary border-b border-border">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <p className="text-sm tracking-[0.2em] uppercase text-primary mb-6 font-sans">
              Coffee Table Book
            </p>
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-foreground mb-6">
              Power of Niagara
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-4 font-sans">
              Niagara Falls - Power That Changed the World - From Falling Water to Flowing Current: Niagara and the Rise of AC Power - The War of Currents and the Birth of Modern Power Distribution
            </p>
            <p className="text-muted-foreground leading-relaxed font-sans italic">
              Long before wires crossed continents and lights flicked on at the touch of a switch, Ongiara / Onguiaahra: Nee-ah-gah-rah: Onyara: Jo&apos;sgöhsodö&apos; - thundering waters of Niagara Falls thundered endlessly. Some came for its beauty, poets for inspiration—but engineers came for something else entirely. They saw power.
            </p>
          </div>
        </section>

        {/* CTA */}
        <section className="py-24 lg:py-32 border-t border-border">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="max-w-3xl">
              <p className="text-sm tracking-[0.2em] uppercase text-primary mb-6 font-sans">
                Get Involved
              </p>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground leading-[1.2] text-balance mb-6">
                Interested in Tesla Research and Patent Publications and Digital Archive Project
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-8 font-sans">
                Contact us to learn more about our publications or to inquire about collaboration opportunities.
              </p>
              <Link href="/contact">
                <Button size="lg">
                  Connect
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
