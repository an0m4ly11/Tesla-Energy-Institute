"use client"

import { useState } from "react"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { CheckCircle } from "lucide-react"

const programs = [
  {
    id: "research-fellowship",
    title: "Research Fellowship",
    duration: "1-2 years",
    description: "Join our research teams working on breakthrough energy technologies.",
  },
  {
    id: "graduate-program",
    title: "Graduate Program",
    duration: "2-4 years",
    description: "Pursue advanced degrees while contributing to cutting-edge research.",
  },
  {
    id: "visiting-scientist",
    title: "Visiting Scientist",
    duration: "3-12 months",
    description: "Collaborate with our teams on specific research projects.",
  },
  {
    id: "internship",
    title: "Summer Internship",
    duration: "10-12 weeks",
    description: "Gain hands-on experience in sustainable energy research.",
  },
]

export default function ApplyPage() {
  const [step, setStep] = useState(1)
  const [submitted, setSubmitted] = useState(false)
  const [formData, setFormData] = useState({
    program: "",
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    education: "",
    experience: "",
    motivation: "",
  })

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (step < 3) {
      setStep(step + 1)
    } else {
      console.log("[v0] Application submitted:", formData)
      setSubmitted(true)
    }
  }

  if (submitted) {
    return (
      <>
        <Navigation />
        <main className="pt-20 min-h-screen flex items-center justify-center">
          <div className="w-full max-w-xl px-6 py-24 text-center">
            <CheckCircle className="w-16 h-16 mx-auto mb-8 text-foreground" />
            <h1 className="text-3xl font-bold tracking-tight text-foreground mb-4">
              Application Submitted
            </h1>
            <p className="text-lg text-muted-foreground mb-8">
              Thank you for your interest in joining Tesla Energy Institute. 
              We have received your application and will be in touch within 2-3 weeks.
            </p>
            <p className="text-sm text-muted-foreground">
              A confirmation email has been sent to {formData.email}
            </p>
          </div>
        </main>
        <Footer />
      </>
    )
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
                Apply
              </p>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-foreground leading-[1.1] text-balance mb-8">
                Join our mission
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed">
                We are looking for exceptional individuals who share our passion for 
                sustainable energy and want to make a meaningful impact on the world.
              </p>
            </div>
          </div>
        </section>

        {/* Application Form */}
        <section className="py-24 lg:py-32">
          <div className="max-w-3xl mx-auto px-6 lg:px-8">
            {/* Progress */}
            <div className="flex items-center justify-between mb-12">
              {[1, 2, 3].map((s) => (
                <div key={s} className="flex items-center">
                  <div
                    className={`w-10 h-10 flex items-center justify-center text-sm font-medium ${
                      s <= step
                        ? "bg-foreground text-background"
                        : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {s}
                  </div>
                  {s < 3 && (
                    <div
                      className={`w-24 sm:w-32 h-[2px] ${
                        s < step ? "bg-foreground" : "bg-muted"
                      }`}
                    />
                  )}
                </div>
              ))}
            </div>

            <form onSubmit={handleSubmit}>
              {/* Step 1: Program Selection */}
              {step === 1 && (
                <div>
                  <h2 className="text-2xl font-bold mb-8">Select a Program</h2>
                  <div className="space-y-4">
                    {programs.map((program) => (
                      <label
                        key={program.id}
                        className={`block border p-6 cursor-pointer transition-colors ${
                          formData.program === program.id
                            ? "border-foreground bg-secondary"
                            : "border-border hover:border-muted-foreground"
                        }`}
                      >
                        <input
                          type="radio"
                          name="program"
                          value={program.id}
                          checked={formData.program === program.id}
                          onChange={handleInputChange}
                          className="sr-only"
                        />
                        <div className="flex justify-between items-start mb-2">
                          <h3 className="font-medium">{program.title}</h3>
                          <span className="text-sm text-muted-foreground">
                            {program.duration}
                          </span>
                        </div>
                        <p className="text-sm text-muted-foreground">
                          {program.description}
                        </p>
                      </label>
                    ))}
                  </div>
                </div>
              )}

              {/* Step 2: Personal Information */}
              {step === 2 && (
                <div>
                  <h2 className="text-2xl font-bold mb-8">Personal Information</h2>
                  <div className="space-y-6">
                    <div className="grid sm:grid-cols-2 gap-6">
                      <div>
                        <label htmlFor="firstName" className="block text-sm font-medium mb-2">
                          First Name
                        </label>
                        <Input
                          id="firstName"
                          name="firstName"
                          value={formData.firstName}
                          onChange={handleInputChange}
                          required
                          className="h-12"
                        />
                      </div>
                      <div>
                        <label htmlFor="lastName" className="block text-sm font-medium mb-2">
                          Last Name
                        </label>
                        <Input
                          id="lastName"
                          name="lastName"
                          value={formData.lastName}
                          onChange={handleInputChange}
                          required
                          className="h-12"
                        />
                      </div>
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium mb-2">
                        Email Address
                      </label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                        className="h-12"
                      />
                    </div>
                    <div>
                      <label htmlFor="phone" className="block text-sm font-medium mb-2">
                        Phone Number
                      </label>
                      <Input
                        id="phone"
                        name="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={handleInputChange}
                        className="h-12"
                      />
                    </div>
                    <div>
                      <label htmlFor="education" className="block text-sm font-medium mb-2">
                        Highest Education Level
                      </label>
                      <select
                        id="education"
                        name="education"
                        value={formData.education}
                        onChange={handleInputChange}
                        required
                        className="w-full h-12 px-3 border border-input bg-background text-foreground"
                      >
                        <option value="">Select...</option>
                        <option value="bachelors">Bachelor&apos;s Degree</option>
                        <option value="masters">Master&apos;s Degree</option>
                        <option value="phd">Ph.D.</option>
                        <option value="postdoc">Post-doctoral</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                  </div>
                </div>
              )}

              {/* Step 3: Experience & Motivation */}
              {step === 3 && (
                <div>
                  <h2 className="text-2xl font-bold mb-8">Experience & Motivation</h2>
                  <div className="space-y-6">
                    <div>
                      <label htmlFor="experience" className="block text-sm font-medium mb-2">
                        Relevant Experience
                      </label>
                      <textarea
                        id="experience"
                        name="experience"
                        value={formData.experience}
                        onChange={handleInputChange}
                        rows={4}
                        className="w-full px-3 py-3 border border-input bg-background text-foreground resize-none"
                        placeholder="Describe your relevant research or professional experience..."
                      />
                    </div>
                    <div>
                      <label htmlFor="motivation" className="block text-sm font-medium mb-2">
                        Why do you want to join Tesla Energy Institute?
                      </label>
                      <textarea
                        id="motivation"
                        name="motivation"
                        value={formData.motivation}
                        onChange={handleInputChange}
                        rows={6}
                        required
                        className="w-full px-3 py-3 border border-input bg-background text-foreground resize-none"
                        placeholder="Tell us about your interest in sustainable energy and what you hope to achieve..."
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Navigation */}
              <div className="flex justify-between mt-12 pt-8 border-t border-border">
                {step > 1 ? (
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setStep(step - 1)}
                  >
                    Back
                  </Button>
                ) : (
                  <div />
                )}
                <Button
                  type="submit"
                  disabled={step === 1 && !formData.program}
                >
                  {step === 3 ? "Submit Application" : "Continue"}
                </Button>
              </div>
            </form>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
