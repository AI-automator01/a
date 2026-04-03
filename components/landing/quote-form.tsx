"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { CheckCircle, Shield, Clock, Phone } from "lucide-react"

const services = [
  "Lawn Care & Maintenance",
  "Garden Design & Planting",
  "Tree & Shrub Services",
  "Hardscaping & Patios",
  "Irrigation Systems",
  "Complete Landscape Makeover",
  "Other / Multiple Services",
]

export function QuoteForm() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    address: "",
    service: "",
  })
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [errors, setErrors] = useState<{ [key: string]: string }>({})

  const validateForm = () => {
    const newErrors: { [key: string]: string } = {}
    if (!formData.name.trim()) newErrors.name = "Name is required"
    if (!formData.phone.trim()) {
      newErrors.phone = "Phone is required"
    } else if (!/^[\d\s\-()+ ]{10,}$/.test(formData.phone)) {
      newErrors.phone = "Please enter a valid phone number"
    }
    if (!formData.address.trim()) newErrors.address = "Address is required"
    if (!formData.service) newErrors.service = "Please select a service"
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (validateForm()) {
      setIsSubmitted(true)
    }
  }

  if (isSubmitted) {
    return (
      <section id="quote-form" className="bg-secondary py-16 md:py-20">
        <div className="mx-auto max-w-2xl px-4 text-center">
          <div className="rounded-2xl border border-border bg-card p-8 shadow-lg md:p-12">
            <div className="mb-6 flex justify-center">
              <div className="flex h-20 w-20 items-center justify-center rounded-full bg-primary/10">
                <CheckCircle className="h-12 w-12 text-primary" />
              </div>
            </div>
            <h2 className="mb-4 text-2xl font-bold text-foreground md:text-3xl">
              Thank You!
            </h2>
            <p className="mb-6 text-muted-foreground">
              We&apos;ve received your request and will call you within 24 hours
              to schedule your free consultation.
            </p>
            <p className="text-sm text-muted-foreground">
              Need immediate assistance? Call us at{" "}
              <a
                href="tel:+15551234567"
                className="font-semibold text-primary hover:underline"
              >
                (555) 123-4567
              </a>
            </p>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section id="quote-form" className="bg-secondary py-16 md:py-20">
      <div className="mx-auto max-w-6xl px-4">
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
          <div>
            <h2 className="mb-4 text-2xl font-bold text-foreground md:text-3xl lg:text-4xl text-balance">
              Get Your Free Quote Today
            </h2>
            <p className="mb-8 text-muted-foreground text-pretty">
              Fill out the form and one of our landscaping experts will contact
              you within 24 hours to discuss your project and provide a detailed
              estimate.
            </p>

            <div className="space-y-4">
              {[
                {
                  icon: CheckCircle,
                  text: "No obligation - completely free estimate",
                },
                {
                  icon: Shield,
                  text: "Licensed, insured & background-checked team",
                },
                {
                  icon: Clock,
                  text: "Quick response within 24 hours",
                },
              ].map((item) => (
                <div key={item.text} className="flex items-center gap-3">
                  <item.icon className="h-5 w-5 shrink-0 text-primary" />
                  <span className="text-foreground">{item.text}</span>
                </div>
              ))}
            </div>

            <div className="mt-8 flex items-center gap-4 rounded-xl border border-border bg-card p-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary">
                <Phone className="h-6 w-6 text-primary-foreground" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">
                  Prefer to talk now?
                </p>
                <a
                  href="tel:+15551234567"
                  className="text-lg font-semibold text-foreground hover:text-primary"
                >
                  (555) 123-4567
                </a>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-border bg-card p-6 shadow-lg md:p-8">
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label
                  htmlFor="name"
                  className="mb-2 block text-sm font-medium text-foreground"
                >
                  Full Name
                </label>
                <Input
                  id="name"
                  type="text"
                  placeholder="John Smith"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  className={errors.name ? "border-destructive" : ""}
                />
                {errors.name && (
                  <p className="mt-1 text-sm text-destructive">{errors.name}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="phone"
                  className="mb-2 block text-sm font-medium text-foreground"
                >
                  Phone Number
                </label>
                <Input
                  id="phone"
                  type="tel"
                  placeholder="(555) 123-4567"
                  value={formData.phone}
                  onChange={(e) =>
                    setFormData({ ...formData, phone: e.target.value })
                  }
                  className={errors.phone ? "border-destructive" : ""}
                />
                {errors.phone && (
                  <p className="mt-1 text-sm text-destructive">{errors.phone}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="address"
                  className="mb-2 block text-sm font-medium text-foreground"
                >
                  Property Address
                </label>
                <Input
                  id="address"
                  type="text"
                  placeholder="123 Main St, City"
                  value={formData.address}
                  onChange={(e) =>
                    setFormData({ ...formData, address: e.target.value })
                  }
                  className={errors.address ? "border-destructive" : ""}
                />
                {errors.address && (
                  <p className="mt-1 text-sm text-destructive">
                    {errors.address}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="service"
                  className="mb-2 block text-sm font-medium text-foreground"
                >
                  Service Needed
                </label>
                <Select
                  value={formData.service}
                  onValueChange={(value) =>
                    setFormData({ ...formData, service: value })
                  }
                >
                  <SelectTrigger
                    id="service"
                    className={errors.service ? "border-destructive" : ""}
                  >
                    <SelectValue placeholder="Select a service" />
                  </SelectTrigger>
                  <SelectContent>
                    {services.map((service) => (
                      <SelectItem key={service} value={service}>
                        {service}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {errors.service && (
                  <p className="mt-1 text-sm text-destructive">
                    {errors.service}
                  </p>
                )}
              </div>

              <Button
                type="submit"
                size="lg"
                className="w-full bg-accent text-accent-foreground hover:bg-accent/90 text-lg py-6 font-semibold"
              >
                Get My Free Quote
              </Button>

              <p className="text-center text-xs text-muted-foreground">
                By submitting, you agree to receive calls and texts about your
                inquiry. Your information is secure and will never be shared.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
