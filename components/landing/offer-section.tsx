"use client"

import { Button } from "@/components/ui/button"
import { Gift, Clock } from "lucide-react"

export function OfferSection() {
  const scrollToForm = () => {
    document.getElementById("quote-form")?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section className="bg-accent py-12 md:py-16">
      <div className="mx-auto max-w-4xl px-4 text-center">
        <div className="mb-4 flex justify-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-accent-foreground/10">
            <Gift className="h-8 w-8 text-accent-foreground" />
          </div>
        </div>
        
        <h2 className="mb-3 text-2xl font-bold text-accent-foreground md:text-3xl lg:text-4xl">
          Spring Special: 15% Off All Services
        </h2>
        
        <p className="mb-6 text-accent-foreground/80 md:text-lg">
          Book your landscaping project this month and save. Limited availability - don&apos;t miss out!
        </p>
        
        <div className="mb-6 flex items-center justify-center gap-2 text-sm text-accent-foreground/70">
          <Clock className="h-4 w-4" />
          <span>Offer ends soon - limited spots remaining</span>
        </div>
        
        <Button
          size="lg"
          onClick={scrollToForm}
          className="bg-foreground text-background hover:bg-foreground/90 text-lg px-10 py-6 font-semibold"
        >
          Claim Your 15% Discount
        </Button>
      </div>
    </section>
  )
}
