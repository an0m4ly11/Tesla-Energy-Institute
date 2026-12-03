import { Metadata } from "next"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { PitchCompetitionNote } from "@/components/pitch-competition-note"
import { ConferenceAgenda } from "@/components/conference-agenda"
import Link from "next/link"
import { Calendar, MapPin, ArrowRight, ExternalLink } from "lucide-react"

const EVENTBRITE_URL = "https://energyfutureconference.eventbrite.com"

export const metadata: Metadata = {
  title: "Energy | Tesla Energy Institute",
  description: "Tesla Energy Future Conference November 4-6, 2026 in Niagara Falls, Ontario Canada. Innovation Month at iHub Niagara Falls.",
}

const events = [
  {
    id: "tesla-conference-2026",
    title: "Tesla Energy Future Conference",
    type: "Conference",
    date: "November 4-6, 2026",
    location: "Niagara Parks Power Station, Niagara Falls, Ontario, Canada",
    description: "Come join us for the premier gathering of energy innovators, researchers, and thought leaders. Explore the future of sustainable energy inspired by Nikola Tesla's vision.",
    featured: true,
  },
  {
    id: "annual-energy-conference",
    title: "Annual Future of Energy Conference",
    type: "Conference",
    date: "Annual",
    location: "Niagara Falls, Ontario, Canada",
    description: "Our flagship annual event bringing together the global energy community to discuss innovations and breakthroughs in sustainable energy.",
    featured: false,
  },
  {
    id: "innovation-month",
    title: "Power Peninsula Innovation Month",
    type: "Program",
    date: "September 2026",
    location: "Niagara Falls, Ontario, Canada",
    description: "A month-long celebration of innovation and entrepreneurship featuring workshops, mentorship, and networking opportunities.",
    featured: false,
  },
  {
    id: "pitch-competition",
    title: "Tesla Energy Future Innovation Award",
    type: "Competition",
    date: "June - November 2026",
    location: "Niagara Falls, Ontario, Canada",
    description: "The Tesla Energy Future Innovation Award will be granted to a project that seems impossible today but promises to revolutionize life in the next century.",
    featured: false,
  },
]

const officialGreetings = [
  {
    name: "Wayne Gates, MPP",
    title: "Niagara Falls, Fort Erie, and Niagara-on-the-Lake",
    image: "/images/wayne-gates-mpp-greeting.jpg",
    pdf: "/documents/wayne-gates-mpp-greetings.pdf",
  },
  {
    name: "Tony Baldinelli, MP",
    title: "Niagara Falls—Niagara-on-the-Lake, House of Commons",
    image: "/images/tony-baldinelli-mp-greeting.jpg",
    pdf: "/documents/tony-baldinelli-mp-greetings.pdf",
  },
]

export default function EventsPage() {
  const featuredEvent = events.find(e => e.featured)
  const otherEvents = events.filter(e => !e.featured)

  return (
    <>
      <Navigation />
      <main className="pt-20 font-sans">
        {/* Featured Event */}
        {featuredEvent && (
          <section className="relative py-24 lg:py-32 text-background overflow-hidden">
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: "url('/images/currents-niagara-power-transformed.jpg')" }}
              aria-hidden="true"
            />
            <div className="absolute inset-0 bg-foreground/75" aria-hidden="true" />
            <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
              <div className="max-w-3xl">
                <span className="inline-block text-xs tracking-wider uppercase px-3 py-1 bg-primary text-primary-foreground mb-6">
                  Featured Event
                </span>
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.2] text-balance mb-6">
                  {featuredEvent.title}
                </h2>
                <p className="text-lg text-background/80 mb-8">
                  {featuredEvent.description}
                </p>

                <div className="flex flex-wrap gap-6 text-sm text-background/80 mb-8">
                  <span className="flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    {featuredEvent.date}
                  </span>
                  <span className="flex items-center gap-2">
                    <MapPin className="w-4 h-4" />
                    {featuredEvent.location}
                  </span>
                </div>

                <a href={EVENTBRITE_URL} target="_blank" rel="noopener noreferrer" className="inline-block">
                  <Button 
                    size="lg" 
                    className="bg-primary text-primary-foreground hover:bg-primary/90"
                  >
                    Register
                    <ArrowRight className="ml-3 h-4 w-4" />
                  </Button>
                </a>
              </div>
            </div>
          </section>
        )}

        {/* Keynote Speaker */}
        <section className="py-16 lg:py-20 border-b border-border">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="max-w-3xl mb-12">
              <p className="text-sm tracking-[0.2em] uppercase text-primary mb-4">
                Keynote Speaker
              </p>
              <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-foreground leading-[1.2] text-balance">
                We are excited to announce the keynote speaker for our event, Joanna Osawe, Founder, President &amp; CEO of WiRE
              </h2>
            </div>

            <div className="grid md:grid-cols-[minmax(0,400px)_1fr] gap-8 lg:gap-12 items-start">
              <div className="flex flex-col gap-6">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/joanna-osawe-headshot.jpg"
                  alt="Portrait of Joanna Osawe, Founder, President and CEO of Women in Renewable Energy (WiRE)"
                  className="w-full h-auto border border-border"
                />
                <a
                  href="https://womeninrenewableenergy.ca"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 group"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/images/wire-logo.png"
                    alt="Women in Renewable Energy (WiRE) logo"
                    className="w-16 h-16 flex-shrink-0"
                  />
                  <span className="inline-flex items-center gap-2 text-sm font-medium text-primary group-hover:underline">
                    womeninrenewableenergy.ca
                    <ExternalLink className="w-4 h-4" />
                  </span>
                </a>
              </div>

              <div>
                <h3 className="text-xl font-bold text-foreground">Joanna Osawe</h3>
                <p className="text-sm tracking-wider uppercase text-muted-foreground mb-6">
                  Founder, President and CEO, Women in Renewable Energy (WiRE)
                </p>
                <div className="space-y-4 text-muted-foreground leading-relaxed">
                  <p>
                    Joanna Osawe is a distinguished leader and advocate for a sustainable and inclusive energy future. As the President &amp; CEO of Women in Renewable Energy (WiRE), she is at the forefront of advancing the role of women and underrepresented groups within the energy sector. With a dynamic 15+ year management career spanning prominent renewable and energy companies across Canada and the United States, Joanna has a proven track record of steering complex projects from conception to completion.
                  </p>
                  <p>
                    Her unique background in languages, holding an Honours BA from Western University, has provided her with a distinct advantage in navigating the intricate landscape of the global energy transition. Recognised for her expertise, Joanna was appointed to the federal Sustainable Development Advisory Council, where she advises Canada&apos;s Minister of Environment and Climate Change. This role underscores her significant contributions to shaping national and international energy policy and her commitment to a resilient and equitable energy future for all.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Mayor's Greeting */}
        <section className="py-16 lg:py-20 bg-secondary border-b border-border">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="mb-8">
              <p className="text-sm tracking-[0.2em] uppercase text-primary mb-4">
                Greetings from Niagara Falls
              </p>
            </div>
            <div className="grid md:grid-cols-[1fr_400px] gap-8 items-start">
              <div>
                <blockquote className="text-xl md:text-2xl font-medium text-foreground leading-relaxed mb-6 text-balance">
                  &quot;Thank you for your efforts preserving the iconic Tesla legacy, supporting learning, development and education, and fostering community connection through this special acknowledgement in Niagara Falls!&quot;
                </blockquote>
                <div className="flex items-center gap-4">
                  <div>
                    <p className="font-bold text-foreground">Mayor Jim Diodati &amp; Members of Council</p>
                    <p className="text-sm text-muted-foreground">City of Niagara Falls</p>
                  </div>
                </div>
              </div>
              <div className="relative">
                <a 
                  href="https://blobs.vusercontent.net/blob/Mayor%20Diodati%20Greetigns%20Conference%20-F4GChcyeQdTLZYAoSyq9ncMF8kfwT2.pdf"
                  download="mayor-diodati-greetings.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block group"
                >
                  <div className="relative bg-background border border-border shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="/images/mayor-diodati-greeting.jpg"
                      alt="Official greeting from Mayor Jim Diodati and Members of Council, City of Niagara Falls, for the Tesla Energy Future International Conference"
                      className="w-full h-auto"
                    />
                    <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/5 transition-colors flex items-center justify-center">
                      <span className="opacity-0 group-hover:opacity-100 transition-opacity bg-primary text-primary-foreground px-4 py-2 text-sm font-medium">
                        View Full Letter
                      </span>
                    </div>
                  </div>
                </a>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-8 mt-12">
              {officialGreetings.map((greeting) => (
                <div key={greeting.name} className="flex flex-col">
                  <a
                    href={greeting.pdf}
                    download
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block group"
                  >
                    <div className="relative bg-background border border-border shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={greeting.image || "/placeholder.svg"}
                        alt={`Official greeting letter from ${greeting.name}, ${greeting.title}, for the Tesla Energy Future International Conference`}
                        className="w-full h-auto"
                      />
                      <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/5 transition-colors flex items-center justify-center">
                        <span className="opacity-0 group-hover:opacity-100 transition-opacity bg-primary text-primary-foreground px-4 py-2 text-sm font-medium">
                          View Full Letter
                        </span>
                      </div>
                    </div>
                  </a>
                  <div className="mt-4">
                    <p className="font-bold text-foreground">{greeting.name}</p>
                    <p className="text-sm text-muted-foreground">{greeting.title}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Tesla Energy Conference */}
        <section className="py-16 lg:py-20 border-b border-border">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="mb-12">
              <p className="text-sm tracking-[0.2em] uppercase text-primary mb-4">
                Tesla Energy Future Conference
              </p>
            </div>

            <div className="bg-secondary border border-border p-8 lg:p-10">
              <div className="grid md:grid-cols-2 gap-8 mb-8">
                <div>
                  <p className="text-sm tracking-wider uppercase text-primary mb-2">Location</p>
                  <p className="text-lg font-semibold text-foreground">Niagara Parks Power Station, Niagara Falls, Ontario, Canada</p>
                </div>
                <div>
                  <p className="text-sm tracking-wider uppercase text-primary mb-2">Dates</p>
                  <p className="text-lg font-semibold text-foreground">November 4-6, 2026</p>
                </div>
              </div>

              <div className="mb-8">
                <p className="text-sm tracking-wider uppercase text-primary mb-2">Theme</p>
                <p className="text-xl md:text-2xl font-bold text-foreground mb-2">
                  From Innovation to Infrastructure: Powering the 21st Century
                </p>
                <p className="text-lg text-muted-foreground italic">
                  Where Power Meets the Future — Harnessing Power, Inspiring the Future
                </p>
              </div>

              <ConferenceAgenda />

              <div className="mt-10">
                <a href={EVENTBRITE_URL} target="_blank" rel="noopener noreferrer" className="inline-block">
                  <Button size="lg">
                    Register
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Pitch Competition */}
        <PitchCompetitionNote />

        {/* Hero */}
        <section className="py-24 lg:py-32 border-b border-border">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="max-w-3xl">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-foreground leading-[1.1] text-balance mb-8">
                Connect &nbsp; Learn &nbsp; Innovate
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed">
                From workshops to our flagship annual conference, our events bring together energy professionals, educators and policy makers — to discover and build our energy future.
              </p>
            </div>
          </div>
        </section>

        {/* Other Events */}
        <section className="py-24 lg:py-32">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="mb-16">
              <p className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-primary mb-6">
                2026
              </p>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground leading-[1.2] text-balance">
                Tesla Everywhere
              </h2>
            </div>

            <div className="space-y-0">
              {otherEvents.map((event) => (
                <div
                  key={event.id}
                  className="group border-t border-border last:border-b py-8 hover:bg-secondary/50 px-4 -mx-4 transition-colors"
                >
                  <div className="grid md:grid-cols-[1fr_200px_200px] gap-4 items-start">
                    <div>
                      <span className="text-xs tracking-wider uppercase text-primary">
                        {event.type}
                      </span>
                      <h3 className="text-xl font-bold mt-2 mb-2">
                        {event.title}
                      </h3>
                      <p className="text-muted-foreground">
                        {event.description}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Calendar className="w-4 h-4" />
                      {event.date}
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <MapPin className="w-4 h-4" />
                      {event.location}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact CTA */}
        <section className="py-24 lg:py-32 bg-secondary">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="max-w-3xl">
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground leading-[1.2] text-balance mb-6">
                Interested in Our Energy
              </h2>
              <p className="text-lg text-muted-foreground mb-8">
                We welcome collaboration from individuals and organizations who are passionate about building opportunities and enabling future generations to secure energy that is sustainable, community-based and environmentally sound.
              </p>
              <Link href="/contact">
                <Button size="lg">
                  Connect
                  <ArrowRight className="ml-2 h-4 w-4" />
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
