"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function PitchCompetitionNote() {
  return (
    <section className="py-16 lg:py-20 border-b border-border">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="mb-12">
          <p className="text-sm tracking-[0.2em] uppercase text-primary mb-4">
            Innovation Competition
          </p>
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-foreground leading-[1.2] text-balance">
            June 2026 — November 2026
          </h2>
        </div>

        <div className="bg-secondary border border-border p-8 lg:p-10">
          <h3 className="text-2xl md:text-3xl font-bold text-primary mb-6">
            Tesla Energy Future Innovation Award
          </h3>
          
          <p className="text-muted-foreground leading-relaxed mb-6">
            The Tesla Energy Future Innovation Award will be granted to a project that seems impossible today but promises to revolutionize life in the next century, reflecting Tesla&apos;s futurist mindset.
          </p>
          
          <p className="text-muted-foreground leading-relaxed mb-8">
            <span className="font-semibold text-foreground">Visionary Focus: </span>Our Award highlights &quot;the future is for those who can see it,&quot; encouraging projects that push the boundaries.
          </p>

          <div className="space-y-4 mb-8">
            <p className="text-foreground">
              Contest applications are open now
            </p>
            <p className="text-foreground">
              10 finalists will be selected during Innovation Week in Niagara Falls <span className="font-semibold text-primary">September 2026</span>
            </p>
            <p className="text-foreground">
              Winners will be announced at Tesla Energy Future Conference closing ceremony at the Niagara Parks Power Station on <span className="font-semibold text-primary">November 6th 2026</span>
            </p>
          </div>

          <Link href="/contact" className="inline-block">
            <Button size="lg">
              Request Application
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  )
}
