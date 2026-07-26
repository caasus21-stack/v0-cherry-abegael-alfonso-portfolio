import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Settings, Zap, Globe, Workflow } from "lucide-react"

const services = [
  {
    icon: Zap,
    title: "AI & Automation",
    description: "Workflow building with Zapier, Make, n8n & GHL. API integrations, webhooks, JSON mapping, prompt engineering, and generative AI implementation.",
  },
  {
    icon: Globe,
    title: "Technical VA Services",
    description: "Website creation, wireframing, tool & systems setup, error troubleshooting, graphic design, and process improvement & optimization.",
  },
  {
    icon: Settings,
    title: "Operations & Admin Support",
    description: "Project management, meeting coordination, SOP creation, CRM upkeep, calendar management, onboarding & training, and state compliance filing.",
  },
  {
    icon: Workflow,
    title: "Process Optimization",
    description: "Streamlining business operations, creating efficient workflows, documentation systems, and implementing best practices for team productivity.",
  },
]

export function Services() {
  return (
    <section id="services" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-primary text-sm font-medium uppercase tracking-wider mb-3">
            What I Do
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">
            Services
          </h2>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {services.map((service, index) => (
            <Card 
              key={index} 
              className="bg-card border-border hover:border-primary/50 transition-all duration-300 group"
            >
              <CardHeader>
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <service.icon className="w-6 h-6 text-primary" />
                </div>
                <CardTitle className="text-xl text-foreground">{service.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-muted-foreground leading-relaxed">
                  {service.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
