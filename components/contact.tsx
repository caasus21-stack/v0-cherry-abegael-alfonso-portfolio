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
                Ready to streamline your business?
              </CardTitle>
              <CardDescription className="text-muted-foreground max-w-xl mx-auto">
                Let&apos;s discuss how I can help automate your workflows, 
                manage your operations, and give you back valuable time.
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="flex flex-col items-center gap-6">
                {/* CTA Button */}
                <Button size="lg" className="gap-2 text-base" asChild>
                  <Link href="https://calendly.com" target="_blank" rel="noopener noreferrer">
                    <Calendar className="w-5 h-5" />
                    Schedule a Call
                  </Link>
                </Button>

                {/* Contact Info */}
                <div className="flex flex-col md:flex-row items-center gap-6 mt-6 pt-6 border-t border-border w-full justify-center">
                  <Link 
                    href="mailto:cherry.sus@email.com" 
                    className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
                  >
                    <Mail className="w-4 h-4" />
                    <span>cherry.sus@email.com</span>
                  </Link>
                  <Link 
                    href="https://linkedin.com" 
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
                  >
                    <Linkedin className="w-4 h-4" />
                    <span>LinkedIn</span>
                  </Link>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <MapPin className="w-4 h-4" />
                    <span>Philippines</span>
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
