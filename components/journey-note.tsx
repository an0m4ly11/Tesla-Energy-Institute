"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"

interface Note {
  year: string
  text: string
}

interface JourneyNoteProps {
  notes: Note[]
}

export function JourneyNote({ notes }: JourneyNoteProps) {
  const fullText = notes.map(note => `${note.year}\n\n${note.text}`).join("\n\n---\n\n")
  const [displayedText, setDisplayedText] = useState("")
  const [isTyping, setIsTyping] = useState(true)
  const [showFull, setShowFull] = useState(false)

  useEffect(() => {
    if (showFull) {
      setDisplayedText(fullText)
      setIsTyping(false)
      return
    }

    if (!isTyping) return

    let index = 0
    const interval = setInterval(() => {
      if (index < fullText.length) {
        setDisplayedText(fullText.slice(0, index + 1))
        index++
      } else {
        setIsTyping(false)
        clearInterval(interval)
      }
    }, 20)

    return () => clearInterval(interval)
  }, [fullText, isTyping, showFull])

  const handleShowFull = () => {
    setShowFull(true)
    setDisplayedText(fullText)
    setIsTyping(false)
  }

  // Function to render text with styled years
  const renderStyledText = (text: string) => {
    const parts = text.split(/(\d{4}-\d{4}|---)/g)
    return parts.map((part, index) => {
      if (/^\d{4}-\d{4}$/.test(part)) {
        return (
          <span key={index} className="text-2xl md:text-3xl font-bold text-primary block mb-4 mt-8 first:mt-0">
            {part}
          </span>
        )
      }
      if (part === "---") {
        return <hr key={index} className="border-border my-8" />
      }
      return <span key={index}>{part}</span>
    })
  }

  return (
    <div className="bg-background border border-border p-8 lg:p-12 shadow-sm">
      {/* Header */}
      <div className="flex items-center justify-between mb-8 pb-6 border-b border-border">
        <span className="text-sm tracking-[0.2em] uppercase text-muted-foreground font-sans">
          Notes from our journey
        </span>
        {isTyping && (
          <Button
            variant="ghost"
            size="sm"
            onClick={handleShowFull}
            className="text-xs text-muted-foreground hover:text-foreground"
          >
            Read full note
          </Button>
        )}
      </div>

      {/* Letter content area - styled like a handwritten note */}
      <div 
        className="min-h-[400px] font-serif text-lg leading-loose text-muted-foreground"
        style={{ 
          backgroundImage: 'repeating-linear-gradient(transparent, transparent 31px, hsl(var(--border)) 31px, hsl(var(--border)) 32px)',
          backgroundPosition: '0 8px'
        }}
      >
        <div className="whitespace-pre-wrap">
          {renderStyledText(displayedText)}
          {isTyping && <span className="inline-block w-0.5 h-6 bg-primary ml-0.5 animate-pulse" />}
        </div>
      </div>
    </div>
  )
}
