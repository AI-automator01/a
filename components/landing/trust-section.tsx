import { Award, Clock, Shield, Users, Star } from "lucide-react"

const trustItems = [
  {
    icon: Users,
    value: "500+",
    label: "Happy Customers",
  },
  {
    icon: Clock,
    value: "15+",
    label: "Years Experience",
  },
  {
    icon: Award,
    value: "100%",
    label: "Satisfaction Rate",
  },
  {
    icon: Shield,
    value: "Fully",
    label: "Licensed & Insured",
  },
]

const testimonials = [
  {
    name: "Sarah M.",
    location: "Oakville",
    text: "They completely transformed our backyard! The team was professional, on time, and the results exceeded our expectations. Highly recommend!",
    rating: 5,
  },
  {
    name: "James R.",
    location: "Burlington",
    text: "Best landscaping company we've ever worked with. Fair pricing, excellent communication, and stunning results. Our neighbors keep asking who did our yard!",
    rating: 5,
  },
  {
    name: "Michelle T.",
    location: "Milton",
    text: "From design to completion, everything was seamless. They really listened to what we wanted and delivered beyond our dreams. Worth every penny!",
    rating: 5,
  },
]

export function TrustSection() {
  return (
    <section className="bg-card py-16 md:py-20">
      <div className="mx-auto max-w-6xl px-4">
        <div className="mb-12 grid grid-cols-2 gap-6 md:grid-cols-4">
          {trustItems.map((item) => (
            <div
              key={item.label}
              className="flex flex-col items-center text-center"
            >
              <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
                <item.icon className="h-7 w-7 text-primary" />
              </div>
              <div className="text-2xl font-bold text-foreground md:text-3xl">
                {item.value}
              </div>
              <div className="text-sm text-muted-foreground">{item.label}</div>
            </div>
          ))}
        </div>

        <div className="mb-8 text-center">
          <h2 className="mb-2 text-2xl font-bold text-foreground md:text-3xl">
            What Our Customers Say
          </h2>
          <p className="text-muted-foreground">
            Join hundreds of satisfied homeowners
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.name}
              className="rounded-xl border border-border bg-background p-6 shadow-sm"
            >
              <div className="mb-3 flex gap-0.5">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star
                    key={i}
                    className="h-4 w-4 fill-accent text-accent"
                  />
                ))}
              </div>
              <p className="mb-4 text-foreground/80">
                &ldquo;{testimonial.text}&rdquo;
              </p>
              <div className="flex items-center gap-2">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground">
                  {testimonial.name.charAt(0)}
                </div>
                <div>
                  <div className="font-medium text-foreground">
                    {testimonial.name}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {testimonial.location}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
