"use client"

import { useState } from "react"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Heart, Zap, Users, Globe } from "lucide-react"

const donationAmounts = [50, 100, 250, 500, 1000, 2500]

const impactAreas = [
  {
    icon: Zap,
    title: "Research Innovation",
    description: "Fund breakthrough research in sustainable energy technologies.",
  },
  {
    icon: Users,
    title: "Education Programs",
    description: "Support scholarships and training for the next generation of energy leaders.",
  },
  {
    icon: Globe,
    title: "Global Outreach",
    description: "Expand our impact to communities worldwide.",
  },
]

export default function DonatePage() {
  const [amount, setAmount] = useState<number | string>(100)
  const [customAmount, setCustomAmount] = useState("")
  const [isMonthly, setIsMonthly] = useState(false)

  const handleAmountSelect = (value: number) => {
    setAmount(value)
    setCustomAmount("")
  }

  const handleCustomAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    setCustomAmount(value)
    setAmount(value ? parseInt(value) : "")
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("[v0] Donation submitted:", { amount, isMonthly })
  }

  return (
    <>
      <Navigation />
      <main className="pt-20">
        {/* Hero */}
        <section className="py-24 lg:py-32 border-b border-border">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="max-w-3xl">
              <p className="text-sm tracking-[0.2em] uppercase text-muted-foreground mb-6">
                Support Our Work
              </p>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-foreground leading-[1.1] text-balance mb-8">
                Power the future
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Your contribution directly supports groundbreaking research, world-class 
                education, and global initiatives that are shaping the future of energy.
              </p>
            </div>
          </div>
        </section>

        {/* Donation Form */}
        <section className="py-24 lg:py-32">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
              {/* Form */}
              <div>
                <h2 className="text-2xl font-bold mb-8">Make a Donation</h2>

                <form onSubmit={handleSubmit} className="space-y-8">
                  {/* Donation Type */}
                  <div>
                    <div className="grid grid-cols-2 gap-4">
                      <button
                        type="button"
                        onClick={() => setIsMonthly(false)}
                        className={`py-4 text-center border transition-colors ${
                          !isMonthly
                            ? "border-foreground bg-foreground text-background"
                            : "border-border hover:border-muted-foreground"
                        }`}
                      >
                        One-time
                      </button>
                      <button
                        type="button"
                        onClick={() => setIsMonthly(true)}
                        className={`py-4 text-center border transition-colors ${
                          isMonthly
                            ? "border-foreground bg-foreground text-background"
                            : "border-border hover:border-muted-foreground"
                        }`}
                      >
                        Monthly
                      </button>
                    </div>
                  </div>

                  {/* Amount Selection */}
                  <div>
                    <label className="block text-sm font-medium mb-4">
                      Select Amount
                    </label>
                    <div className="grid grid-cols-3 gap-3">
                      {donationAmounts.map((value) => (
                        <button
                          key={value}
                          type="button"
                          onClick={() => handleAmountSelect(value)}
                          className={`py-4 text-center border transition-colors ${
                            amount === value
                              ? "border-foreground bg-secondary"
                              : "border-border hover:border-muted-foreground"
                          }`}
                        >
                          ${value}
                        </button>
                      ))}
                    </div>
                    <div className="mt-4">
                      <Input
                        type="number"
                        placeholder="Custom amount"
                        value={customAmount}
                        onChange={handleCustomAmountChange}
                        className="h-12"
                        min="1"
                      />
                    </div>
                  </div>

                  {/* Donor Info */}
                  <div className="space-y-4">
                    <Input placeholder="Full Name" className="h-12" required />
                    <Input type="email" placeholder="Email Address" className="h-12" required />
                  </div>

                  {/* Submit */}
                  <Button
                    type="submit"
                    className="w-full h-14 text-base"
                    disabled={!amount}
                  >
                    <Heart className="mr-2 h-5 w-5" />
                    Donate ${amount || 0}
                    {isMonthly ? "/month" : ""}
                  </Button>

                  
                </form>
              </div>

              {/* Impact */}
              <div>
                <h2 className="text-2xl font-bold mb-8">Your Impact</h2>
                <div className="space-y-8">
                  {impactAreas.map((area) => (
                    <div key={area.title} className="flex gap-6">
                      <div className="w-12 h-12 bg-secondary flex items-center justify-center flex-shrink-0">
                        <area.icon className="w-6 h-6 text-foreground" />
                      </div>
                      <div>
                        <h3 className="font-medium mb-2">{area.title}</h3>
                        <p className="text-sm text-muted-foreground">
                          {area.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-12 p-8 bg-secondary">
                  <h3 className="font-medium mb-4">Major Gifts</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    For donations of $10,000 or more, please contact our development 
                    team to discuss naming opportunities and customized giving programs.
                  </p>
                  <a
                    href="mailto:development@teslaenergyinstitute.org"
                    className="text-sm text-foreground hover:underline underline-offset-4"
                  >
                    development@teslaenergyinstitute.org
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
