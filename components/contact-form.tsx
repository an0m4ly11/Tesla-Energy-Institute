"use client"

import { useState, useActionState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { submitContactForm, ContactFormState } from "@/app/actions/contact"
import { Send } from "lucide-react"

function generateMathQuestion() {
  const num1 = Math.floor(Math.random() * 10) + 1
  const num2 = Math.floor(Math.random() * 10) + 1
  return { num1, num2, answer: num1 + num2 }
}

export function ContactForm() {
  const [state, formAction, isPending] = useActionState<ContactFormState, FormData>(
    submitContactForm,
    null
  )
  
  const [mathQuestion, setMathQuestion] = useState(() => generateMathQuestion())
  const [mathAnswer, setMathAnswer] = useState("")
  const [mathError, setMathError] = useState(false)
  const [subject, setSubject] = useState("")

  const handleNewQuestion = () => {
    setMathQuestion(generateMathQuestion())
    setMathAnswer("")
    setMathError(false)
  }

  const handleSubmit = (formData: FormData) => {
    if (parseInt(mathAnswer) !== mathQuestion.answer) {
      setMathError(true)
      return
    }
    setMathError(false)
    formData.set("subject", subject)
    formAction(formData)
  }

  return (
    <form action={handleSubmit} className="space-y-6">
      {state?.message && (
        <div
          className={`p-4 border ${
            state.success
              ? "bg-green-50 border-green-200 text-green-800"
              : "bg-red-50 border-red-200 text-red-800"
          }`}
        >
          {state.message}
        </div>
      )}

      <div className="grid md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="name">Name <span className="text-primary">*</span></Label>
          <Input
            id="name"
            name="name"
            type="text"
            placeholder="Your name"
            required
            disabled={isPending}
            className="bg-background"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="email">Email <span className="text-primary">*</span></Label>
          <Input
            id="email"
            name="email"
            type="email"
            placeholder="your@email.com"
            required
            disabled={isPending}
            className="bg-background"
          />
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="phone">Phone</Label>
          <Input
            id="phone"
            name="phone"
            type="tel"
            placeholder="+1 (555) 000-0000"
            disabled={isPending}
            className="bg-background"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="subject">Subject <span className="text-primary">*</span></Label>
          <Select value={subject} onValueChange={setSubject} required disabled={isPending}>
            <SelectTrigger className="bg-background">
              <SelectValue placeholder="Select a subject" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="general">General Inquiry</SelectItem>
              <SelectItem value="research">Research & Projects</SelectItem>
              <SelectItem value="education">Education Programs</SelectItem>
              <SelectItem value="conference">Conference / Events</SelectItem>
              <SelectItem value="partnership">Partnership Opportunities</SelectItem>
              <SelectItem value="media">Media / Press</SelectItem>
              <SelectItem value="other">Other</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="message">Message <span className="text-primary">*</span></Label>
        <Textarea
          id="message"
          name="message"
          placeholder="How can we help you?"
          rows={5}
          required
          disabled={isPending}
          className="bg-background resize-none"
        />
      </div>

      {/* Security Check */}
      <div className="bg-background border border-border p-4 space-y-3">
        <p className="text-sm font-medium text-foreground">
          Security Check: <span className="text-muted-foreground">{mathQuestion.num1} + {mathQuestion.num2} = ?</span>
        </p>
        <div className="flex gap-3">
          <Input
            type="text"
            placeholder="Your answer"
            value={mathAnswer}
            onChange={(e) => {
              setMathAnswer(e.target.value)
              setMathError(false)
            }}
            className={`flex-1 ${mathError ? "border-red-500" : ""}`}
            disabled={isPending}
          />
          <Button 
            type="button" 
            variant="outline" 
            onClick={handleNewQuestion}
            disabled={isPending}
          >
            New
          </Button>
        </div>
        {mathError && (
          <p className="text-sm text-red-500">Incorrect answer. Please try again.</p>
        )}
      </div>

      <Button type="submit" size="lg" className="w-full" disabled={isPending || !subject}>
        <Send className="w-4 h-4 mr-2" />
        {isPending ? "Sending..." : "Send Message"}
      </Button>
    </form>
  )
}
