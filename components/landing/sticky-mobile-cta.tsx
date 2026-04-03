"use client"

import { Phone } from "lucide-react"

export function StickyMobileCta() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 border-t border-border bg-card p-3 shadow-lg md:hidden">
      <a
        href="tel:+15551234567"
        className="flex items-center justify-center gap-2 rounded-lg bg-primary px-6 py-3 font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
      >
        <Phone className="h-5 w-5" />
        <span>Call Now - (555) 123-4567</span>
      </a>
    </div>
  )
}
