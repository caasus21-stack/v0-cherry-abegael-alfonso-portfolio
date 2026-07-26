"use client"

import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, Sparkles, User } from "lucide-react"

const tools = ["BigQuery", "Python", "SQL", "Snowflake", "Azure"]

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
              <span className="text-primary">12+ Years Experience</span>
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
            Senior Data Engineer │ Cloud Architect │ AI-Assisted Developer
          </p>

          {/* Description */}
          <p className="text-base md:text-lg text-muted-foreground mb-8 max-w-2xl leading-relaxed">
            Senior Data Engineer with 12+ years of expertise designing, modernizing, and optimizing enterprise-scale 
            data platforms across cloud and on-premises environments. Specialized in ETL pipelines, cloud migration, 
            data warehousing, Python automation, and data quality engineering. Experienced with Google Cloud Platform (BigQuery), 
            Microsoft Azure, and AI-assisted tools. I help organizations build scalable, efficient data solutions that 
            drive business intelligence and strategic decision-making.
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
