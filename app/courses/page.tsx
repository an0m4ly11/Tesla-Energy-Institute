import { Metadata } from "next"
import Link from "next/link"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { ScholarshipApplication } from "@/components/scholarship-application"
import { ArrowRight } from "lucide-react"

export const metadata: Metadata = {
  title: "Frequency | Tesla Energy Institute",
  description: "Educational programs and partner institutions worldwide.",
}

export default function CoursesPage() {
  return (
    <>
      <Navigation />
      <main className="pt-20 font-sans">
        {/* Hero Section */}
        <section className="relative py-24 lg:py-32 bg-foreground overflow-hidden">
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-5">
            <div className="absolute top-0 left-0 w-full h-full" style={{
              backgroundImage: `radial-gradient(circle at 25% 25%, rgba(255,255,255,0.1) 0%, transparent 50%), 
                               radial-gradient(circle at 75% 75%, rgba(255,255,255,0.1) 0%, transparent 50%)`
            }} />
          </div>
          {/* Decorative Elements */}
          <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-primary/10 to-transparent" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-primary/5 blur-3xl" />
          
          <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
            <div className="max-w-4xl">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-12 h-[2px] bg-primary" />
                <p className="text-sm tracking-[0.2em] uppercase text-primary font-medium">
                  Frequency
                </p>
              </div>
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-background leading-[1.15] mb-8">
                Future of Energy
              </h1>
              <p className="text-lg md:text-xl text-background/80 leading-relaxed max-w-3xl font-sans">
                Tesla Energy Institute partners and their education programs are developed and delivered by following academic requirements and standards for engineering education. All programs are available anywhere anytime — Tesla Everywhere — If you are an educator with keen interest for knowledge transfer, we would like to connect. You want to inspire and service businesses, educators, governments and society at large, to build Future of Energy — we would be honored to connect with you. Make a first step, drop us a line.
              </p>
            </div>
          </div>
        </section>

        {/* Education Programs */}
        <section className="py-24 lg:py-32 bg-secondary border-t border-border">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-24">
              <div>
                <p className="text-sm tracking-[0.2em] uppercase text-primary mb-6 font-sans">
                  Education Programs
                </p>
                <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground leading-[1.2] text-balance">
                  Tesla Everywhere
                </h2>
              </div>
              <div className="space-y-4">
                <div className="bg-background p-5 border border-border border-l-4 border-l-primary">
                  <span className="text-lg font-bold text-foreground">Micro-credentials</span>
                </div>
                <div className="bg-background p-5 border border-border border-l-4 border-l-primary">
                  <span className="text-lg font-bold text-foreground">Certificates</span>
                </div>
                <div className="bg-background p-5 border border-border border-l-4 border-l-primary">
                  <span className="text-lg font-bold text-foreground">Diplomas</span>
                </div>
                <div className="bg-background p-5 border border-border border-l-4 border-l-primary">
                  <span className="text-lg font-bold text-foreground">Undergraduate Studies (Bachelor&apos;s Degree)</span>
                  <p className="text-sm text-muted-foreground mt-2">Electrical Engineering, Green Power Engineering, Biomedical Engineering</p>
                </div>
                <div className="bg-background p-5 border border-border border-l-4 border-l-primary">
                  <span className="text-lg font-bold text-foreground">Graduate Degrees (Masters and Doctoral Studies)</span>
                  <p className="text-sm text-muted-foreground mt-2">Masters in Environmental Studies, Vedic Studies, Human Energy &amp; Doctoral Studies in Future of Energy</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Scholarship Section */}
        <section className="py-24 lg:py-32 border-t border-border">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-24">
              <div>
                <p className="text-sm tracking-[0.2em] uppercase text-primary mb-6 font-sans">
                  Scholarship Award
                </p>
                <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground leading-[1.2] text-balance mb-6">
                  Tesla Energy Institute Scholarship
                </h2>
                <p className="text-lg text-muted-foreground leading-relaxed mb-6 font-sans">
                  The Scholarship Award is awarded annually by TESLA Energy Institute to promote the education opportunities for future generations in research, development and innovation in science and engineering.
                </p>
                <p className="text-lg text-muted-foreground leading-relaxed mb-6 font-sans">
                  Successful scholarship candidate, individual student or education institution, will be determined prior to the TESLA Energy Future International Conference and receive their award at the Gala Dinner.
                </p>
                <ScholarshipApplication />
              </div>
              <div>
                <h3 className="text-xl font-bold text-foreground mb-6">Past Winners</h3>
                <div className="space-y-6">
                  <div className="bg-background p-6 border border-border border-l-4 border-l-primary">
                    <span className="text-lg font-bold text-foreground">2016</span>
                    <p className="text-sm text-muted-foreground mt-2 font-sans">
                      Milan Kordic, BSc, Electrical and Computer Engineering, McMaster University, Hamilton
                    </p>
                  </div>
                  <div className="bg-background p-6 border border-border border-l-4 border-l-primary">
                    <span className="text-lg font-bold text-foreground">2017</span>
                    <ul className="text-sm text-muted-foreground mt-2 font-sans space-y-1">
                      <li>Mathilde Valentin, M.Eng, Renewable Energy, École de Technologie Supériere, Montréal</li>
                      <li>Pierre-Luc Paradis, PhD, Engineering, École de Technologie Supériere, Montréal</li>
                    </ul>
                  </div>
                  <div className="bg-background p-6 border border-border border-l-4 border-l-primary">
                    <span className="text-lg font-bold text-foreground">2018</span>
                    <ul className="text-sm text-muted-foreground mt-2 font-sans space-y-1">
                      <li>Izabella Bozzo, M. Eng, McGill University, Montréal</li>
                      <li>Abdulrahman Elzoka, Bachelor of Engineering, McGill University, Montréal</li>
                    </ul>
                  </div>
                  <div className="bg-background p-6 border border-border border-l-4 border-l-primary">
                    <span className="text-lg font-bold text-foreground">2019</span>
                    <p className="text-sm text-muted-foreground mt-2 font-sans">
                      Angus McLean, CAD/CAM Engineering Technology Program, Saskatchewan Polytechnic, Saskatoon
                    </p>
                  </div>
                  <div className="bg-background p-6 border border-border border-l-4 border-l-primary">
                    <span className="text-lg font-bold text-foreground">2020</span>
                    <p className="text-sm text-muted-foreground mt-2 font-sans italic">—</p>
                  </div>
                  <div className="bg-background p-6 border border-border border-l-4 border-l-primary">
                    <span className="text-lg font-bold text-foreground">2021</span>
                    <p className="text-sm text-muted-foreground mt-2 font-sans italic">—</p>
                  </div>
                  <div className="bg-background p-6 border border-border border-l-4 border-l-primary">
                    <span className="text-lg font-bold text-foreground">2022</span>
                    <p className="text-sm text-muted-foreground mt-2 font-sans">
                      Students Library at Tesla University
                    </p>
                  </div>
                  <div className="bg-background p-6 border border-border border-l-4 border-l-primary">
                    <span className="text-lg font-bold text-foreground">2023</span>
                    <p className="text-sm text-muted-foreground mt-2 font-sans">
                      Arwin Fingal, Tesla University Aruba
                    </p>
                  </div>
                  <div className="bg-background p-6 border border-border border-l-4 border-l-primary">
                    <span className="text-lg font-bold text-foreground">2024</span>
                    <p className="text-sm text-muted-foreground mt-2 font-sans">
                      Edelysse Nicolaas, Tesla University Aruba
                    </p>
                  </div>
                  <div className="bg-background p-6 border border-border border-l-4 border-l-primary">
                    <span className="text-lg font-bold text-foreground">2025</span>
                    <p className="text-sm text-muted-foreground mt-2 font-sans">
                      Tesla Research Press Co, Niagara Falls, Canada
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Tesla Quote Section */}
        <section className="py-24 lg:py-32 bg-primary">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-[2px] bg-primary-foreground/50" />
              <p className="text-sm tracking-[0.2em] uppercase text-primary-foreground/70 font-sans">
                Tesla&apos;s Words
              </p>
            </div>
            <blockquote className="text-2xl md:text-3xl lg:text-4xl font-bold text-primary-foreground leading-tight mb-8">
              &quot;When your education limits your imagination, it&apos;s called indoctrination.&quot;
            </blockquote>
            <p className="text-lg text-primary-foreground/70 font-sans">
              — Nikola Tesla
            </p>
          </div>
        </section>

        {/* CTA */}
        <section className="py-24 lg:py-32 bg-foreground">
          <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-background leading-[1.2] text-balance mb-10">
              Interested in Our Frequency
            </h2>
            <Link href="/contact">
              <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 font-sans">
                Connect
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
