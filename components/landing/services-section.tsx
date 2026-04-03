import {
  Leaf,
  Flower2,
  TreeDeciduous,
  Shovel,
  Droplets,
  Fence,
} from "lucide-react"

const services = [
  {
    icon: Leaf,
    title: "Lawn Care & Maintenance",
    description:
      "Weekly mowing, edging, fertilization, and weed control to keep your lawn lush and healthy year-round.",
  },
  {
    icon: Flower2,
    title: "Garden Design & Planting",
    description:
      "Custom garden designs with beautiful flower beds, shrubs, and ornamental plants tailored to your style.",
  },
  {
    icon: TreeDeciduous,
    title: "Tree & Shrub Services",
    description:
      "Professional pruning, trimming, and removal. Keep your trees healthy and your property safe.",
  },
  {
    icon: Shovel,
    title: "Hardscaping & Patios",
    description:
      "Stone patios, walkways, retaining walls, and outdoor living spaces that add value to your home.",
  },
  {
    icon: Droplets,
    title: "Irrigation Systems",
    description:
      "Efficient sprinkler system installation and repair to keep your landscape perfectly watered.",
  },
  {
    icon: Fence,
    title: "Fencing & Borders",
    description:
      "Quality fence installation and decorative borders to define and protect your outdoor space.",
  },
]

export function ServicesSection() {
  return (
    <section id="services" className="bg-secondary py-16 md:py-20 scroll-mt-20">
      <div className="mx-auto max-w-6xl px-4">
        <div className="mb-12 text-center">
          <h2 className="mb-3 text-2xl font-bold text-foreground md:text-3xl lg:text-4xl text-balance">
            Complete Landscaping Services
          </h2>
          <p className="mx-auto max-w-2xl text-muted-foreground text-pretty">
            From routine maintenance to complete outdoor transformations, we handle
            every aspect of your landscaping needs with expert care.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <div
              key={service.title}
              className="group rounded-xl border border-border bg-card p-6 shadow-sm transition-shadow hover:shadow-md"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 transition-colors group-hover:bg-primary/20">
                <service.icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="mb-2 text-lg font-semibold text-foreground">
                {service.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
