import { Phone, Mail, MapPin, Clock } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-foreground py-12 pb-24 md:pb-12">
      <div className="mx-auto max-w-6xl px-4">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <h3 className="mb-4 text-lg font-bold text-background">
              GreenScape Pro
            </h3>
            <p className="text-sm text-background/70 leading-relaxed">
              Professional landscaping services transforming outdoor spaces since 2009.
              Licensed, insured, and committed to excellence.
            </p>
          </div>

          <div>
            <h4 className="mb-4 font-semibold text-background">Contact Us</h4>
            <ul className="space-y-3">
              <li>
                <a
                  href="tel:+15551234567"
                  className="flex items-center gap-2 text-sm text-background/70 hover:text-background"
                >
                  <Phone className="h-4 w-4" />
                  (555) 123-4567
                </a>
              </li>
              <li>
                <a
                  href="mailto:info@greenscapepro.com"
                  className="flex items-center gap-2 text-sm text-background/70 hover:text-background"
                >
                  <Mail className="h-4 w-4" />
                  info@greenscapepro.com
                </a>
              </li>
              <li className="flex items-start gap-2 text-sm text-background/70">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0" />
                <span>Serving the Greater Toronto Area</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 font-semibold text-background">Hours</h4>
            <ul className="space-y-2 text-sm text-background/70">
              <li className="flex items-center gap-2">
                <Clock className="h-4 w-4" />
                <span>Mon-Fri: 8am - 6pm</span>
              </li>
              <li className="pl-6">Sat: 9am - 4pm</li>
              <li className="pl-6">Sun: Closed</li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 font-semibold text-background">Our Services</h4>
            <ul className="space-y-2 text-sm text-background/70">
              <li>Lawn Care & Maintenance</li>
              <li>Garden Design & Planting</li>
              <li>Tree & Shrub Services</li>
              <li>Hardscaping & Patios</li>
              <li>Irrigation Systems</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-background/20 pt-8 text-center">
          <p className="text-sm text-background/60">
            &copy; {new Date().getFullYear()} GreenScape Pro Landscaping. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
