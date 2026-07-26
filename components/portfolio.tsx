"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Clock, DollarSign } from "lucide-react"

const categories = ["All", "Migration", "Optimization", "Cloud"]

const projects = [
  {
    category: "Migration",
    title: "Snowflake to BigQuery ETL Migration",
    description: "Led comprehensive migration of 50+ ETL pipelines from Snowflake to BigQuery, improving scalability and reducing costs by 35%",
    timeSaved: "40% faster queries",
    valueSaved: "35% cost reduction",
    tags: ["BigQuery", "Snowflake", "Python", "Cloud Migration"],
  },
  {
    category: "Cloud",
    title: "Teradata to Snowflake Modernization",
    description: "Refactored legacy Teradata ETL into native Snowflake solutions with enhanced performance and maintainability",
    timeSaved: "50% faster execution",
    valueSaved: "$500K+ annual savings",
    tags: ["Snowflake", "Teradata", "ETL", "Cloud Architecture"],
  },
  {
    category: "Optimization",
    title: "Data Pipeline Performance Tuning",
    description: "Optimized SQL transformations and data warehouse architecture, achieving significant performance improvements across enterprise datasets",
    timeSaved: "60% query time reduction",
    valueSaved: "$250K savings",
    tags: ["SQL", "Python", "Performance", "BigQuery"],
  },
  {
    category: "Cloud",
    title: "Azure Data Platform Migration",
    description: "Modernized ETL by migrating enterprise workloads to Microsoft Azure with improved scalability and governance",
    timeSaved: "45% faster deployment",
    valueSaved: "30% cost savings",
    tags: ["Microsoft Azure", "ETL", "Data Platform", "Migration"],
  },
  {
    category: "Optimization",
    title: "Data Quality Framework Implementation",
    description: "Built comprehensive data validation and quality controls framework using Python and SQL with automated reconciliation",
    timeSaved: "20+ hours/week validation",
    valueSaved: "100% data accuracy",
    tags: ["Python", "Data Quality", "Validation", "Framework"],
  },
  {
    category: "Migration",
    title: "BigQuery Compatibility Conversion",
    description: "Converted 1000+ SQL scripts from multiple platforms for BigQuery compatibility, ensuring seamless cloud transition",
    timeSaved: "Automated conversion",
    valueSaved: "200+ hours saved",
    tags: ["BigQuery", "SQL", "Automation", "Script Conversion"],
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
