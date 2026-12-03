import { Metadata } from "next"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ArrowUpRight, Zap, GraduationCap, Globe, Sun, Cpu, Battery } from "lucide-react"

export const metadata: Metadata = {
  title: "Projects | Tesla Energy Institute",
  description: "Tesla Future Energy International Conference, Scholarship Awards, Tesla University, Science and Engineering Curriculum Development, and more.",
}

const projects = [
  {
    id: "tesla-conference",
    icon: Zap,
    title: "Tesla Future Energy International Conference",
    category: "Event",
    location: "Worldwide",
    description: "Annual gathering of energy innovators, researchers, and thought leaders exploring the future of sustainable energy inspired by Tesla's vision.",
  },
  {
    id: "scholarship-award",
    icon: GraduationCap,
    title: "Scholarship Award",
    category: "Education",
    location: "Worldwide",
    description: "Supporting the next generation of scientists and engineers with financial assistance to pursue their education in energy-related fields.",
  },
  {
    id: "tesla-university",
    icon: GraduationCap,
    title: "Tesla University",
    category: "Education",
    location: "Worldwide",
    description: "A global educational initiative offering courses, certifications, and degree programs in partnership with institutions across Canada, EU, US, and Caribbean.",
  },
  {
    id: "curriculum-development",
    icon: Cpu,
    title: "Science and Engineering Curriculum Development",
    category: "Education",
    location: "Worldwide",
    description: "Developing comprehensive curricula that integrate Tesla's principles into modern science and engineering education.",
  },
  {
    id: "online-collaboration",
    icon: Globe,
    title: "Teaching/Learning Online Collaboration Tool",
    category: "Technology",
    location: "Worldwide",
    description: "Digital platforms enabling global collaboration between educators and learners in energy science and engineering.",
  },
  {
    id: "grid-security",
    icon: Zap,
    title: "Grid Security and Flow",
    category: "Research",
    location: "Ontario, Canada",
    description: "Research into improving electrical grid security, stability, and efficient power flow distribution.",
  },
  {
    id: "ev-storage",
    icon: Battery,
    title: "EV Storage Capacity, Range, IoT",
    category: "Research",
    location: "Ontario, Canada",
    description: "Advancing electric vehicle technology through improved storage capacity, extended range, and IoT integration.",
  },
  {
    id: "environmental-stewardship",
    icon: Globe,
    title: "Online Collaboration Tool for Environmental Stewardship",
    category: "Technology",
    location: "Worldwide",
    description: "Digital tools connecting environmental advocates and organizations for collaborative sustainability initiatives.",
  },
  {
    id: "solar-distribution",
    icon: Sun,
    title: "Solar Distribution and Transmission Education Series",
    category: "Education",
    location: "Caribbean",
    description: "Educational programs focused on solar energy distribution and transmission technologies for Caribbean communities.",
  },
  {
    id: "electricity-exchange",
    icon: Zap,
    title: "Tesla Energy Electricity Exchange",
    category: "Innovation",
    location: "Worldwide",
    description: "Pioneering new models for electricity exchange and distribution inspired by Tesla's vision of accessible energy for all.",
  },
]

export default function ProjectsPage() {
  return (
    <>
      <Navigation />
      <main className="pt-20 font-sans">
        {/* Hero Section */}
        <section className="py-24 lg:py-32 border-b border-border">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="max-w-3xl">
              <p className="text-sm tracking-[0.2em] uppercase text-primary mb-6 font-sans">
                Our Projects
              </p>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-foreground leading-[1.1] text-balance mb-8">
                Building Tesla&apos;s Legacy Worldwide
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed font-sans">
                Tesla Energy Institute envisions building blocks where Nikola Tesla&apos;s tribe continues working on telling Nikola&apos;s story—what and how did he accomplish, where and with whom did he work, what work of Nikola&apos;s is in use in today&apos;s society, and where do we go from here.
              </p>
            </div>
          </div>
        </section>

        {/* Tesla Quote */}
        <section className="py-16 bg-foreground text-background">
          <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
            <blockquote className="text-xl md:text-2xl font-bold leading-relaxed">
              &ldquo;The day when we shall know exactly what electricity is will chronicle an event probably 
              greater, more important than any other recorded in the history of the human race.&rdquo;
            </blockquote>
            <cite className="block mt-6 text-background/70 font-sans">— Nikola Tesla</cite>
          </div>
        </section>

        {/* Projects Grid */}
        <section className="py-24 lg:py-32">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-px bg-border">
              {projects.map((project) => (
                <article
                  key={project.id}
                  className="bg-background p-8 lg:p-12 group hover:bg-secondary transition-colors"
                >
                  <div className="flex items-start justify-between mb-8">
                    <div className="p-3 border border-primary/20 bg-primary/5">
                      <project.icon className="w-6 h-6 text-primary" />
                    </div>
                    <span className="text-xs tracking-wider uppercase px-3 py-1 border border-border text-muted-foreground font-sans">
                      {project.location}
                    </span>
                  </div>

                  <p className="text-sm text-primary mb-2 font-sans">
                    {project.category}
                  </p>
                  <h2 className="text-2xl font-bold mb-4 text-foreground">
                    {project.title}
                  </h2>
                  <p className="text-muted-foreground leading-relaxed font-sans">
                    {project.description}
                  </p>
                </article>
              ))}
            </div>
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
                Support Our Projects
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-8 font-sans">
                Help us continue Tesla&apos;s legacy through research, education, and global collaboration. Your support enables breakthrough projects worldwide.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/contact">
                  <Button size="lg" className="w-full sm:w-auto">
                    Connect
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
