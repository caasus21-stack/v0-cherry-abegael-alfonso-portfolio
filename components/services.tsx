import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Settings, Zap, Globe, Workflow } from "lucide-react"

const services = [
  {
    icon: Zap,
    title: "ETL Pipeline Design & Development",
    description: "Design and build scalable data pipelines for enterprise environments. Expertise in Snowflake, BigQuery, and cloud-native ETL solutions. Transform complex data requirements into efficient, maintainable pipelines.",
  },
  {
    icon: Globe,
    title: "Cloud Migration & Modernization",
    description: "Migrate legacy data systems to modern cloud platforms. Expert in moving workloads from on-premises to Google Cloud Platform and Microsoft Azure with minimal disruption and maximum efficiency.",
  },
  {
    icon: Settings,
    title: "Data Quality & Validation Engineering",
    description: "Build comprehensive data quality frameworks and validation systems. Ensure data accuracy, consistency, and integrity across all pipeline stages with automated reconciliation and quality controls.",
  },
  {
    icon: Workflow,
    title: "Performance Optimization & Architecture",
    description: "Optimize data platform performance through advanced SQL tuning, architecture improvements, and scalability design. Deliver faster query execution and reduced operational costs at enterprise scale.",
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
