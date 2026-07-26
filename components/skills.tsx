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
    title: "Data Engineering",
    skills: [
      "Data Pipelines & ETL Development",
      "Data Integration & Migration",
      "Data Warehousing & Architecture",
      "Data Validation & Quality Engineering",
    ],
  },
  {
    title: "Programming Languages",
    skills: [
      "Python",
      "SQL",
      "Shell Scripting",
      "Prompt Engineering",
    ],
  },
  {
    title: "Cloud Platforms",
    skills: [
      "Google Cloud Platform (BigQuery)",
      "Microsoft Azure",
      "Cloud Migration & Architecture",
      "Performance Optimization",
    ],
  },
  {
    title: "Data Platforms & Databases",
    skills: [
      "Snowflake",
      "BigQuery",
      "SQL Server",
      "Oracle, Db2, Teradata",
    ],
  },
  {
    title: "Orchestration & DevOps",
    skills: [
      "Apache Airflow",
      "GitHub & CI/CD",
      "Data Pipeline Automation",
    ],
  },
  {
    title: "AI & Analytics",
    skills: [
      "OpenAI & Azure OpenAI",
      "Claude & GitHub Copilot",
      "Power BI & Star Schema Design",
      "AI-Assisted Development",
    ],
  },
]

const tools = [
  { name: "BigQuery", icon: Cloud },
  { name: "Snowflake", icon: Database },
  { name: "Python", icon: FileText },
  { name: "Apache Airflow", icon: Zap },
  { name: "Microsoft Azure", icon: Cloud },
  { name: "Google Cloud", icon: Cloud },
  { name: "SQL Server", icon: Database },
  { name: "GitHub", icon: FileText },
  { name: "Power BI", icon: Trello },
  { name: "Oracle", icon: Database },
  { name: "OpenAI", icon: Zap },
  { name: "Azure OpenAI", icon: Cloud },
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
