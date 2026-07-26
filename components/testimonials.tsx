"use client"

import { useEffect, useRef, useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Quote } from "lucide-react"

const testimonials = [
  {
    quote: "Client testimonial goes here. Share feedback about your experience working together.",
    name: "Client Name",
    role: "Position, Company Name",
  },
  {
    quote: "Team member testimonial goes here. Share your thoughts about collaboration and work.",
    name: "Team Member Name",
    role: "Position, Company Name",
  },
  {
    quote: "Client testimonial goes here. Highlight the impact and results achieved.",
    name: "Client Name",
    role: "Position, Company Name",
  },
  {
    quote: "Team member testimonial goes here. Describe the working relationship and contributions.",
    name: "Team Member Name",
    role: "Position, Company Name",
  },
  {
    quote: "Client testimonial goes here. Share specific outcomes and benefits.",
    name: "Client Name",
    role: "Position, Company Name",
  },
  {
    quote: "Team member testimonial goes here. Highlight skills and positive attributes.",
    name: "Team Member Name",
    role: "Position, Company Name",
  },
]

export function Testimonials() {
  const scrollRef = useRef<HTMLDivElement>(null)
  const [isPaused, setIsPaused] = useState(false)

  useEffect(() => {
    const scrollContainer = scrollRef.current
    if (!scrollContainer) return

    let animationFrameId: number
    let scrollPosition = 0
    const scrollSpeed = 0.5

    const scroll = () => {
      if (!isPaused && scrollContainer) {
        scrollPosition += scrollSpeed
        if (scrollPosition >= scrollContainer.scrollWidth / 2) {
          scrollPosition = 0
        }
        scrollContainer.scrollLeft = scrollPosition
      }
      animationFrameId = requestAnimationFrame(scroll)
    }

    animationFrameId = requestAnimationFrame(scroll)

    return () => {
      cancelAnimationFrame(animationFrameId)
    }
  }, [isPaused])

  return (
    <section id="testimonials" className="py-24 overflow-hidden">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-primary text-sm font-medium uppercase tracking-wider mb-3">
            What They Say
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">
            Client & Team Feedback
          </h2>
        </div>
      </div>

      {/* Scrolling Testimonials */}
      <div 
        ref={scrollRef}
        className="flex gap-6 overflow-x-hidden cursor-grab px-4"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        {[...testimonials, ...testimonials].map((testimonial, index) => (
          <Card 
            key={index} 
            className="min-w-[350px] md:min-w-[400px] bg-card border-border flex-shrink-0"
          >
            <CardContent className="pt-6">
              <Quote className="w-8 h-8 text-primary/30 mb-4" />
              <p className="text-muted-foreground leading-relaxed mb-6">
                {`"${testimonial.quote}"`}
              </p>
              <div>
                <p className="font-semibold text-foreground">{testimonial.name}</p>
                <p className="text-sm text-muted-foreground">{testimonial.role}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  )
}
