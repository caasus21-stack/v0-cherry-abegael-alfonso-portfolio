"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Clock, DollarSign } from "lucide-react"

const categories = ["All", "Zapier", "n8n", "Make.com"]

const projects = [
  {
    category: "n8n",
    title: "AI Weather Forecast Post",
    description: "Automated daily weather-based social media content",
    timeSaved: "10 hrs/week",
    valueSaved: "$250/week",
    tags: ["n8n", "OpenAI", "Facebook API"],
  },
  {
    category: "Make.com",
    title: "Auto Sort Gmail Attachments",
    description: "AI-powered Gmail attachment organizer for Google Drive",
    timeSaved: "7 hrs/week",
    valueSaved: "$175/week",
    tags: ["Make.com", "Gmail", "Google Drive", "AI"],
  },
  {
    category: "Zapier",
    title: "AI Content Repurposing",
    description: "Auto transcribe and distribute content across platforms",
    timeSaved: "15 hrs/week",
    valueSaved: "$450/week",
    tags: ["Zapier", "AI", "Content", "Social Media"],
  },
  {
    category: "Zapier",
    title: "Asana CRM Automation",
    description: "End-to-end multi-path lead management with AI emails",
    timeSaved: "22 hrs/week",
    valueSaved: "$550/week",
    tags: ["Zapier", "Asana", "Gmail", "CRM"],
  },
  {
    category: "n8n",
    title: "IG / Facebook Page AI Agent",
    description: "AI agent for 24/7 customer message handling",
    timeSaved: "28 hrs/week",
    valueSaved: "$700/week",
    tags: ["n8n", "OpenAI", "Facebook", "AI Agent"],
  },
  {
    category: "Zapier",
    title: "Automated Lead Enrichment",
    description: "Multi-path enrichment with auto personalized outreach",
    timeSaved: "25+ hrs/week",
    valueSaved: "$375+/week",
    tags: ["Zapier", "Apollo", "Slack", "Gmail"],
  },
]

export function Portfolio() {
  const [activeCategory, setActiveCategory] = useState("All")

  const filteredProjects = activeCategory === "All" 
    ? projects 
    : projects.filter(p => p.category === activeCategory)

  return (
    <section id="portfolio" className="py-24">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <p className="text-primary text-sm font-medium uppercase tracking-wider mb-3">
            Portfolio
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">
            Featured Work
          </h2>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                activeCategory === category
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project, index) => (
            <Card 
              key={index} 
              className="bg-card border-border hover:border-primary/50 transition-all duration-300 group overflow-hidden"
            >
              <CardHeader className="pb-3">
                <Badge variant="outline" className="w-fit mb-3 text-xs border-primary/30 text-primary">
                  {project.category}
                </Badge>
                <CardTitle className="text-lg text-foreground group-hover:text-primary transition-colors">
                  {project.title}
                </CardTitle>
                <CardDescription className="text-muted-foreground">
                  {project.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                {/* Stats */}
                <div className="flex gap-4 mb-4 text-sm">
                  <div className="flex items-center gap-1 text-muted-foreground">
                    <Clock className="w-4 h-4 text-primary" />
                    <span>{project.timeSaved}</span>
                  </div>
                  <div className="flex items-center gap-1 text-muted-foreground">
                    <DollarSign className="w-4 h-4 text-primary" />
                    <span>{project.valueSaved}</span>
                  </div>
                </div>
                
                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, tagIndex) => (
                    <Badge 
                      key={tagIndex} 
                      variant="secondary" 
                      className="text-xs"
                    >
                      {tag}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
