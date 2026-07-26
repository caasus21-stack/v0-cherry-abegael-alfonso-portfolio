import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Calendar, Mail, MapPin, Linkedin } from "lucide-react"
import Link from "next/link"

export function Contact() {
  return (
    <section id="contact" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-primary text-sm font-medium uppercase tracking-wider mb-3">
            Get In Touch
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">
            Book a Free Discovery Call
          </h2>
        </div>

        <div className="max-w-4xl mx-auto">
          <Card className="bg-card border-border">
            <CardHeader className="text-center pb-2">
              <CardTitle className="text-2xl text-foreground">
                Ready to transform your data infrastructure?
              </CardTitle>
              <CardDescription className="text-muted-foreground max-w-xl mx-auto">
                Let&apos;s discuss how I can help you build scalable data platforms, 
                optimize your pipelines, and unlock insights from your enterprise data.
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="flex flex-col items-center gap-6">
                {/* Contact Info */}
                <div className="flex flex-col md:flex-row items-center gap-6 pt-2 w-full justify-center">
                  <Link 
                    href="mailto:cherryabegael.sus@icloud.com" 
                    className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
                  >
                    <Mail className="w-4 h-4" />
                    <span>cherryabegael.sus@icloud.com</span>
                  </Link>
                  <Link 
                    href="tel:+63998-586-9352" 
                    className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
                  >
                    <Calendar className="w-4 h-4" />
                    <span>+63 998-586-9352</span>
                  </Link>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <MapPin className="w-4 h-4" />
                    <span>Las Piñas City, Philippines</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
