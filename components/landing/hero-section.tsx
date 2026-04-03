"use client"

import Image from "next/image"
import { Button } from "@/components/ui/button"
import { CheckCircle, Phone, Star } from "lucide-react"

export function HeroSection() {
  const scrollToForm = () => {
    document.getElementById("quote-form")?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section className="relative min-h-[90vh] flex items-center">
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero-landscape.jpg"
          alt="Beautiful professionally landscaped backyard"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-foreground/90 via-foreground/70 to-foreground/40" />
      </div>

      <div className="relative z-10 w-full px-4 py-16 md:py-24">
        <div className="mx-auto max-w-6xl">
          <div className="max-w-2xl">
            <div className="mb-4 flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-5 w-5 fill-accent text-accent" />
              ))}
              <span className="ml-2 text-sm font-medium text-primary-foreground/90">
                Rated 5 Stars by 200+ Homeowners
              </span>
            </div>

            <h1 className="mb-6 text-4xl font-bold leading-tight tracking-tight text-primary-foreground md:text-5xl lg:text-6xl text-balance">
              Transform Your Outdoor Space Into a Stunning Oasis
            </h1>

            <p className="mb-8 text-lg text-primary-foreground/80 md:text-xl text-pretty">
              Professional landscaping services that boost your home&apos;s curb appeal and value. 
              From lawn care to complete garden transformations.
            </p>

            <ul className="mb-8 space-y-3">
              {[
                "Free No-Obligation Quote",
                "Licensed & Fully Insured",
                "100% Satisfaction Guaranteed",
              ].map((item) => (
                <li key={item} className="flex items-center gap-3 text-primary-foreground/90">
                  <CheckCircle className="h-5 w-5 shrink-0 text-accent" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-col gap-4 sm:flex-row">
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
        </div>
      </div>
    </section>
  )
}
