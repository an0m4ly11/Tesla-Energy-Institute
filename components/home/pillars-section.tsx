"use client"

import { GraduationCap, Globe, Users } from "lucide-react"

const pillars = [
  {
    number: "01",
    icon: GraduationCap,
    title: "Education",
    description: "By disrupting outdated and unequal systems of education and building curriculum for micro credentials, certificates, diplomas, university degrees, MSc, PhD studies including continued education courses worldwide, we enable the next generation of visionary scientists and engineers — Tesla Everywhere.",
  },
  {
    number: "02",
    icon: Users,
    title: "Technology Transfer",
    description: "Building a worldwide network between individual entities and nations that bridge technology gaps, capacity building and collaboration is the core of our vision. If you resonate on the same frequency, let's connect — Tesla Everywhere.",
  },
  {
    number: "03",
    icon: Globe,
    title: "Global Impact",
    description: "Connect, Collaborate, Celebrate. Transmission lines are well established and existing. Power is in all of US — Lines are Open — Plug In, connect Yourself — Knowledge transfer through generations is possible now! Be the member of the network that connects knowledge seekers with knowledge holders — Tesla Everywhere.",
  },
]

export function PillarsSection() {
  return (
    <section className="py-24 lg:py-32 bg-background relative overflow-hidden font-sans">
      {/* Background accent */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 blur-3xl" />
      
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-16 lg:mb-24">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-[2px] bg-primary" />
              <p className="text-sm tracking-[0.2em] uppercase text-primary font-bold">
                Our Focus
              </p>
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-foreground leading-[1.1]">
              Three pillars driving
              <br />
              <span className="text-primary">Tesla&apos;s vision forward</span>
            </h2>
          </div>
          <p className="text-muted-foreground max-w-md lg:text-right">
            Our integrated approach combines Tesla&apos;s revolutionary principles with modern science and global collaboration.
          </p>
        </div>

        {/* Electrical Lines SVG connecting pillars */}
        <div className="hidden md:block relative mb-8">
          <svg 
            className="w-full h-24"
            viewBox="0 0 1200 100"
            preserveAspectRatio="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Three sagging power lines */}
            <path
              d="M100,30 Q400,60 600,35 Q800,10 1100,40"
              fill="none"
              stroke="hsl(var(--primary))"
              strokeWidth="3"
              className="animate-pulse"
            />
            <path
              d="M100,50 Q400,85 600,55 Q800,25 1100,60"
              fill="none"
              stroke="hsl(var(--primary))"
              strokeWidth="3"
              className="animate-pulse"
              style={{ animationDelay: '0.3s' }}
            />
            <path
              d="M100,70 Q400,105 600,75 Q800,45 1100,80"
              fill="none"
              stroke="hsl(var(--primary))"
              strokeWidth="3"
              className="animate-pulse"
              style={{ animationDelay: '0.6s' }}
            />
            {/* Glow effects */}
            <path
              d="M100,30 Q400,60 600,35 Q800,10 1100,40"
              fill="none"
              stroke="hsl(var(--primary))"
              strokeWidth="8"
              opacity="0.15"
            />
            <path
              d="M100,50 Q400,85 600,55 Q800,25 1100,60"
              fill="none"
              stroke="hsl(var(--primary))"
              strokeWidth="8"
              opacity="0.15"
            />
            <path
              d="M100,70 Q400,105 600,75 Q800,45 1100,80"
              fill="none"
              stroke="hsl(var(--primary))"
              strokeWidth="8"
              opacity="0.15"
            />
            {/* Connection nodes at pillar positions */}
            <circle cx="200" cy="50" r="8" fill="hsl(var(--primary))" className="animate-pulse" />
            <circle cx="200" cy="50" r="4" fill="hsl(var(--background))" />
            <circle cx="600" cy="55" r="8" fill="hsl(var(--primary))" className="animate-pulse" style={{ animationDelay: '0.3s' }} />
            <circle cx="600" cy="55" r="4" fill="hsl(var(--background))" />
            <circle cx="1000" cy="60" r="8" fill="hsl(var(--primary))" className="animate-pulse" style={{ animationDelay: '0.6s' }} />
            <circle cx="1000" cy="60" r="4" fill="hsl(var(--background))" />
          </svg>
        </div>

        {/* Pillars Grid */}
        <div className="grid md:grid-cols-3 gap-0 border border-border">
          {pillars.map((pillar, index) => (
            <div
              key={pillar.number}
              className={`group relative p-8 lg:p-10 transition-all duration-300 hover:bg-foreground hover:text-background ${index !== pillars.length - 1 ? 'md:border-r border-b md:border-b-0 border-border' : ''}`}
            >
              {/* Number */}
              <span className="absolute top-6 right-6 text-6xl font-bold text-primary/20 group-hover:text-primary/30 transition-colors">
                {pillar.number}
              </span>
              
              {/* Icon */}
              <div className="w-12 h-12 bg-primary flex items-center justify-center mb-6 group-hover:bg-primary transition-colors">
                <pillar.icon className="w-6 h-6 text-primary-foreground transition-colors" />
              </div>
              
              {/* Content */}
              <h3 className="text-xl font-bold mb-3 text-foreground group-hover:text-background transition-colors">
                {pillar.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed group-hover:text-background/70 transition-colors">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
