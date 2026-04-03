"use client"

import { Button } from "@/components/ui/button"
import { Phone, Star } from "lucide-react"

export function FinalCta() {
  const scrollToForm = () => {
    document.getElementById("quote-form")?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section className="bg-primary py-16 md:py-20">
      <div className="mx-auto max-w-4xl px-4 text-center">
        <div className="mb-4 flex justify-center gap-1">
          {[...Array(5)].map((_, i) => (
            <Star key={i} className="h-6 w-6 fill-accent text-accent" />
          ))}
        </div>
        
        <h2 className="mb-4 text-2xl font-bold text-primary-foreground md:text-3xl lg:text-4xl text-balance">
          Ready to Transform Your Outdoor Space?
        </h2>
        
        <p className="mb-8 text-lg text-primary-foreground/80 md:text-xl text-pretty">
          Join hundreds of happy homeowners who chose us for their landscaping needs.
          Get your free, no-obligation quote today.
        </p>
        
        <div className="flex flex-col justify-center gap-4 sm:flex-row">
          <Button
            size="lg"
            onClick={scrollToForm}
            className="bg-accent text-accent-foreground hover:bg-accent/90 text-lg px-8 py-6 font-semibold"
          >
            Get My Free Quote
          </Button>
          <Button
            size="lg"
            asChild
            className="bg-primary-foreground text-foreground hover:bg-primary-foreground/90 text-lg px-8 py-6 font-semibold shadow-lg"
          >
            <a href="tel:+15551234567">
              <Phone className="mr-2 h-5 w-5" />
              (555) 123-4567
            </a>
          </Button>
        </div>
      </div>
    </section>
  )
}
