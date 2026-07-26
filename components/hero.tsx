"use client"

import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, Sparkles, User } from "lucide-react"

const tools = ["n8n", "MAKE", "Zapier", "GHL"]

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-16 overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/10 via-background to-background" />
      
      <div className="container mx-auto px-4 lg:px-8 py-20 relative">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-12">
          <div className="max-w-4xl lg:max-w-2xl">
          {/* Status Badge */}
          <div className="flex items-center gap-2 mb-8">
            <Badge variant="outline" className="gap-2 px-4 py-2 border-primary/30 bg-primary/5">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              <span className="text-primary">AI Active</span>
            </Badge>
            <div className="flex gap-2">
              {tools.map((tool) => (
                <Badge key={tool} variant="secondary" className="text-xs">
                  {tool}
                </Badge>
              ))}
            </div>
          </div>

          {/* Main Heading */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-foreground mb-6 leading-tight text-balance">
            Hello, I&apos;m{" "}
            <span className="text-primary">Cherry Sus!</span>
          </h1>

          {/* Subtitle */}
          <p className="text-lg md:text-xl text-muted-foreground mb-4 font-medium">
            Technical VA │ AI Automation Specialist │ Data Engineer
          </p>

          {/* Description */}
          <p className="text-base md:text-lg text-muted-foreground mb-8 max-w-2xl leading-relaxed">
            I&apos;m an operations-driven Technical VA with a strong foundation in data engineering 
            and extensive experience in operations and admin support. I help businesses stay organized, 
            streamline workflows, and automate repetitive tasks by leveraging my expertise in AI workflow 
            building, API integrations, JSON mapping, and error troubleshooting. My background in data 
            engineering allows me to design automation systems that are not only efficient but also 
            data-driven and scalable, empowering teams to focus on what matters most.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4">
            <Button asChild size="lg" className="gap-2 text-base">
              <Link href="#contact">
                <Sparkles className="w-4 h-4" />
                Let&apos;s Work Together
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="gap-2 text-base">
              <Link href="#services">
                View Services
                <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>
          </div>
        </div>

          {/* Avatar */}
          <div className="flex-shrink-0 flex justify-center lg:justify-end">
            <div className="relative">
              <div className="w-64 h-64 md:w-80 md:h-80 rounded-full border-4 border-primary/20 overflow-hidden bg-secondary flex items-center justify-center">
                {/* Replace the User icon with your image by uncommenting the Image component below */}
                {/* 
                <Image
                  src="/avatar.jpg"
                  alt="Cherry Sus"
                  fill
                  className="object-cover"
                  priority
                />
                */}
                <User className="w-32 h-32 text-muted-foreground/50" />
              </div>
              {/* Decorative ring */}
              <div className="absolute -inset-4 rounded-full border border-primary/10 -z-10" />
              <div className="absolute -inset-8 rounded-full border border-primary/5 -z-10" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
