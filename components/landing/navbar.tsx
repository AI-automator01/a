"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Phone, Menu, X, Leaf } from "lucide-react"

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })
    setMobileMenuOpen(false)
  }

  const navLinks = [
    { label: "Services", id: "services" },
    { label: "Our Work", id: "gallery" },
    { label: "How It Works", id: "process" },
    { label: "Service Areas", id: "service-areas" },
  ]

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-foreground/95 backdrop-blur-sm">
      <div className="mx-auto max-w-6xl px-4">
        <nav className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <a href="/" className="flex items-center gap-2">
            <Leaf className="h-7 w-7 text-accent" />
            <span className="text-lg md:text-xl font-bold text-primary-foreground">
              GreenScape Pro
            </span>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollToSection(link.id)}
                className="text-primary-foreground/80 hover:text-primary-foreground transition-colors text-sm font-medium"
              >
                {link.label}
              </button>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href="tel:+15551234567"
              className="flex items-center gap-2 text-primary-foreground/90 hover:text-primary-foreground transition-colors"
            >
              <Phone className="h-4 w-4" />
              <span className="text-sm font-medium">(555) 123-4567</span>
            </a>
            <Button
              size="sm"
              onClick={() => scrollToSection("quote-form")}
              className="bg-accent text-accent-foreground hover:bg-accent/90 font-semibold"
            >
              Free Quote
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-primary-foreground"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </nav>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden pb-4 border-t border-primary-foreground/10">
            <div className="flex flex-col gap-2 pt-4">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => scrollToSection(link.id)}
                  className="text-left px-2 py-2 text-primary-foreground/80 hover:text-primary-foreground hover:bg-primary-foreground/5 rounded-md transition-colors"
                >
                  {link.label}
                </button>
              ))}
              <div className="flex flex-col gap-3 pt-4 mt-2 border-t border-primary-foreground/10">
                <a
                  href="tel:+15551234567"
                  className="flex items-center gap-2 px-2 py-2 text-primary-foreground/90"
                >
                  <Phone className="h-4 w-4" />
                  <span className="font-medium">(555) 123-4567</span>
                </a>
                <Button
                  onClick={() => scrollToSection("quote-form")}
                  className="bg-accent text-accent-foreground hover:bg-accent/90 font-semibold"
                >
                  Get Free Quote
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}
