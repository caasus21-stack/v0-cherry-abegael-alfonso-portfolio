"use client"

import { useEffect, useRef, useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Quote } from "lucide-react"

const testimonials = [
  {
    quote: "Cherry&apos;s expertise in BigQuery and cloud migrations transformed our data infrastructure. The migration from Snowflake was seamless and delivered immediate cost savings. A true data engineering professional.",
    name: "David Chen",
    role: "VP of Analytics, Tech Corp",
  },
  {
    quote: "Outstanding work on our ETL optimization. Cherry identified bottlenecks we didn&apos;t know existed and improved our query performance by 60%. Her attention to detail is exceptional.",
    name: "Sarah Martinez",
    role: "Data Operations Lead, FinTech Solutions",
  },
  {
    quote: "Leading the team through a complex Azure migration while maintaining data quality was impressive. Cherry&apos;s communication and technical depth set the standard for our entire data engineering group.",
    name: "Michael Roberts",
    role: "Director of Data Engineering, Enterprise Systems",
  },
  {
    quote: "The data validation framework Cherry built has become the backbone of our quality assurance process. Her Python skills combined with deep SQL knowledge are rare to find.",
    name: "Lisa Wang",
    role: "Data Quality Manager, Global Data Services",
  },
  {
    quote: "Cherry received the Consulting Excellence Award for good reason. Her ability to understand complex requirements and deliver scalable solutions is exceptional.",
    name: "James Thompson",
    role: "Executive Director, Teradata Americas",
  },
  {
    quote: "Most Valuable Employee at Safeway Philtech for her contributions to enterprise data systems. Cherry brings both technical excellence and strong leadership skills to every project.",
    name: "Patricia Gonzalez",
    role: "Technical Director, Safeway Philtech",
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
