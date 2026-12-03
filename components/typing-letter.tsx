"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"

interface TypingLetterProps {
  year: string
  text: string
}

export function TypingLetter({ year, text }: TypingLetterProps) {
  const [displayedText, setDisplayedText] = useState("")
  const [isTyping, setIsTyping] = useState(true)
  const [showFull, setShowFull] = useState(false)

  useEffect(() => {
    if (showFull) {
      setDisplayedText(text)
      setIsTyping(false)
      return
    }

    if (!isTyping) return

    let index = 0
    const interval = setInterval(() => {
      if (index < text.length) {
        setDisplayedText(text.slice(0, index + 1))
        index++
      } else {
        setIsTyping(false)
        clearInterval(interval)
      }
    }, 80)

    return () => clearInterval(interval)
  }, [text, isTyping, showFull])

  const handleShowFull = () => {
    setShowFull(true)
    setDisplayedText(text)
    setIsTyping(false)
  }

  return (
    <div className="bg-background border border-border p-6 lg:p-8 h-full flex flex-col">
      {/* Header with year and button */}
      <div className="flex items-center justify-between mb-6">
        <span className="text-2xl md:text-3xl font-bold text-primary font-sans">
          {year}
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

      {/* Letter content area */}
      <div className="flex-1 min-h-[200px] font-serif">
        <p className="text-muted-foreground leading-relaxed whitespace-pre-wrap">
          {displayedText}
          {isTyping && <span className="inline-block w-0.5 h-5 bg-primary ml-0.5 animate-pulse" />}
        </p>
      </div>
    </div>
  )
}
