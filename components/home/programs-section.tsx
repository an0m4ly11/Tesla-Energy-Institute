"use client"

import { Zap, Radio, Waves } from "lucide-react"

const pathways = [
  {
    number: "01",
    icon: Zap,
    title: "Energy",
  },
  {
    number: "02",
    icon: Radio,
    title: "Frequency",
  },
  {
    number: "03",
    icon: Waves,
    title: "Vibration",
  },
]

export function ProgramsSection() {
  return (
    <section className="pt-6 lg:pt-8 pb-24 lg:pb-32 bg-background relative font-sans">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3">
            <div className="w-12 h-[2px] bg-primary" />
            <p className="text-sm tracking-[0.2em] uppercase text-primary font-medium">
              Connect
            </p>
          </div>
        </div>

        {/* Three Boxes Grid */}
        <div className="grid md:grid-cols-3 gap-0 border border-border">
          {pathways.map((pathway, index) => (
            <div
              key={pathway.number}
              className={`group relative p-8 lg:p-10 transition-all duration-300 hover:bg-foreground hover:text-background ${index !== pathways.length - 1 ? 'md:border-r border-b md:border-b-0 border-border' : ''}`}
            >
              {/* Number */}
              <span className="absolute top-6 right-6 text-6xl font-bold text-primary/20 group-hover:text-primary/30 transition-colors">
                {pathway.number}
              </span>
              
              {/* Icon */}
              <div className="w-12 h-12 bg-primary flex items-center justify-center mb-6 group-hover:bg-primary transition-colors">
                <pathway.icon className="w-6 h-6 text-primary-foreground transition-colors" />
              </div>
              
              {/* Content */}
              <h3 className="text-xl font-bold text-foreground group-hover:text-background transition-colors">
                {pathway.title}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
