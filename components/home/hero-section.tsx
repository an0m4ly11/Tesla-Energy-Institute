"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { useEffect, useState } from "react"

export function HeroSection() {
  const [mounted, setMounted] = useState(false)
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  })

  useEffect(() => {
    setMounted(true)
    
    // Tesla Energy Future Conference: November 4, 2026
    const targetDate = new Date('2026-11-04T09:00:00').getTime()
    
    const calculateTimeLeft = () => {
      const now = new Date().getTime()
      const difference = targetDate - now
      
      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((difference % (1000 * 60)) / 1000)
        })
      }
    }
    
    calculateTimeLeft()
    const timer = setInterval(calculateTimeLeft, 1000)
    
    return () => clearInterval(timer)
  }, [])

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-foreground">
      {/* Animated background elements */}
      <div className="absolute inset-0">
        {/* Large red circle - energy symbol */}
        <div 
          className={`absolute -right-[20%] top-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-primary/20 blur-3xl transition-all duration-1000 ${mounted ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}
        />
        {/* Secondary glow */}
        <div 
          className={`absolute -left-[10%] bottom-0 w-[600px] h-[600px] rounded-full bg-primary/10 blur-3xl transition-all duration-1000 delay-300 ${mounted ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}
        />
        {/* Grid overlay */}
        <div 
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(to right, white 1px, transparent 1px),
                              linear-gradient(to bottom, white 1px, transparent 1px)`,
            backgroundSize: '80px 80px',
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 pt-32 pb-24">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left - Text */}
          <div className={`transition-all duration-700 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            {/* Conference Title */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.1] mb-12 font-sans uppercase text-primary-foreground whitespace-nowrap">
              Tesla Energy Future
            </h1>

            {/* Conference Subtitle & Countdown */}
            <div className="mb-10">
              <h2 className="text-2xl md:text-3xl font-bold text-primary mb-4 font-sans">
                Conference
              </h2>
              <p className="text-base font-semibold text-primary-foreground/70 mb-4 font-sans">
                November 4-6, 2026 — Niagara Falls, Ontario Canada
              </p>
              <div className="flex gap-4">
                <div className="text-center">
                  <div className="w-16 h-16 bg-primary/20 border border-primary/30 flex items-center justify-center">
                    <span className="text-2xl font-bold text-primary-foreground font-sans">{timeLeft.days}</span>
                  </div>
                  <span className="text-xs text-primary-foreground/40 mt-2 block font-sans">Days</span>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 bg-primary/20 border border-primary/30 flex items-center justify-center">
                    <span className="text-2xl font-bold text-primary-foreground font-sans">{timeLeft.hours}</span>
                  </div>
                  <span className="text-xs text-primary-foreground/40 mt-2 block font-sans">Hours</span>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 bg-primary/20 border border-primary/30 flex items-center justify-center">
                    <span className="text-2xl font-bold text-primary-foreground font-sans">{timeLeft.minutes}</span>
                  </div>
                  <span className="text-xs text-primary-foreground/40 mt-2 block font-sans">Minutes</span>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 bg-primary/20 border border-primary/30 flex items-center justify-center">
                    <span className="text-2xl font-bold text-primary-foreground font-sans">{timeLeft.seconds}</span>
                  </div>
                  <span className="text-xs text-primary-foreground/40 mt-2 block font-sans">Seconds</span>
                </div>
              </div>
            </div>

            {/* Buttons */}
            <div className="flex flex-wrap items-center gap-4 mb-12">
              <Link href="/events">
                <Button size="lg" className="h-14 px-8 text-base font-medium bg-transparent border-2 border-primary-foreground/50 text-primary-foreground hover:bg-primary-foreground/10 font-sans">
                  Conference at a Glance
                </Button>
              </Link>
            </div>

            {/* Conference Description */}
            <p className="text-base md:text-lg text-primary-foreground/60 max-w-xl leading-relaxed font-sans">
              Tesla Energy Future Conference — designed for a worldwide audience — energy developers and professionals, investment professionals, educators, futurists, and government institutions to connect, exchange ideas, network, and discover a path for our energy future. What we are certain of: the world needs more and more electricity — let&apos;s build energy future — together — sustainable, community-based, environmentally sound.
            </p>
          </div>

          {/* Right - Tesla Quote */}
          <div className={`flex items-center justify-center transition-all duration-700 delay-300 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <blockquote className="max-w-lg text-center lg:text-right">
              <p className="text-2xl md:text-3xl lg:text-4xl text-primary-foreground/80 italic leading-relaxed font-sans">
                {'"If you want to find the secrets of the universe, think in terms of energy, frequency and vibration."'}
              </p>
              <footer className="mt-6 text-base text-primary-foreground/50 tracking-wide font-sans">
                — Nikola Tesla
              </footer>
            </blockquote>
          </div>
        </div>
      </div>

      
    </section>
  )
}
