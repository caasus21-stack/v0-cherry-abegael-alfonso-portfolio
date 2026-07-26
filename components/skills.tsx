import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { 
  Zap, 
  FileText, 
  MessageSquare, 
  Trello, 
  Calendar,
  Mail,
  Cloud,
  Database
} from "lucide-react"

const skillCategories = [
  {
    title: "Automation & AI Workflows",
    skills: [
      "AI Workflow Building",
      "API Integration",
      "HTTP & Webhooks",
      "JSON Mapping",
    ],
  },
  {
    title: "Data Engineering Foundation",
    skills: [
      "Data Pipeline Design",
      "ETL Processes",
      "Database Management",
      "Data Quality & Validation",
    ],
  },
  {
    title: "Design & Planning",
    skills: [
      "Wireframing",
      "Prompt Engineering",
      "Workflow Documentation",
    ],
  },
  {
    title: "Operations & Support",
    skills: [
      "Error Troubleshooting",
      "Website Management",
      "Admin & Operations Support",
    ],
  },
  {
    title: "Collaboration & Productivity Tools",
    skills: [
      "Jira (task tracking and project management)",
      "Confluence (documentation)",
    ],
  },
]

const tools = [
  { name: "Zapier", icon: Zap },
  { name: "Make", icon: Cloud },
  { name: "n8n", icon: Database },
  { name: "Notion", icon: FileText },
  { name: "Asana", icon: Trello },
  { name: "Slack", icon: MessageSquare },
  { name: "Google Workspace", icon: Mail },
  { name: "Calendly", icon: Calendar },
  { name: "Jira", icon: Trello },
  { name: "Confluence", icon: FileText },
  { name: "SQL", icon: Database },
]

export function Skills() {
  return (
    <section id="skills" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-primary text-sm font-medium uppercase tracking-wider mb-3">
            Expertise
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">
            Skills & Tools
          </h2>
        </div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto mb-16">
          {skillCategories.map((category, index) => (
            <Card key={index} className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-xl text-foreground">{category.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {category.skills.map((skill, skillIndex) => (
                    <li 
                      key={skillIndex} 
                      className="text-muted-foreground flex items-center gap-2"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
                      {skill}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Tools & Platforms */}
        <div className="max-w-6xl mx-auto">
          <h3 className="text-xl font-semibold text-foreground text-center mb-8">
            Tools & Platforms
          </h3>
          <div className="flex flex-wrap justify-center gap-4">
            {tools.map((tool, index) => (
              <Badge 
                key={index} 
                variant="secondary"
                className="flex items-center gap-2 px-4 py-2 text-sm hover:bg-primary/10 hover:text-primary transition-colors cursor-default"
              >
                <tool.icon className="w-4 h-4" />
                {tool.name}
              </Badge>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
