import { MapPin } from "lucide-react"

const areas = [
  "Oakville",
  "Burlington",
  "Milton",
  "Mississauga",
  "Hamilton",
  "Brampton",
  "Georgetown",
  "Halton Hills",
]

export function ServiceAreas() {
  return (
    <section id="service-areas" className="bg-card py-12 md:py-16 scroll-mt-20">
      <div className="mx-auto max-w-6xl px-4">
        <div className="text-center">
          <div className="mb-4 flex justify-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
              <MapPin className="h-6 w-6 text-primary" />
            </div>
          </div>
          
          <h2 className="mb-3 text-xl font-bold text-foreground md:text-2xl">
            Proudly Serving the Greater Toronto Area
          </h2>
          
          <p className="mb-6 text-muted-foreground">
            Professional landscaping services in your neighborhood
          </p>
          
          <div className="flex flex-wrap justify-center gap-3">
            {areas.map((area) => (
              <span
                key={area}
                className="rounded-full border border-border bg-background px-4 py-2 text-sm font-medium text-foreground"
              >
                {area}
              </span>
            ))}
          </div>
          
          <p className="mt-4 text-sm text-muted-foreground">
            Don&apos;t see your area?{" "}
            <a href="tel:+15551234567" className="text-primary hover:underline font-medium">
              Call us
            </a>{" "}
            - we may still be able to help!
          </p>
        </div>
      </div>
    </section>
  )
}
