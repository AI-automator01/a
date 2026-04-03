import { ClipboardList, Paintbrush, PartyPopper } from "lucide-react"

const steps = [
  {
    number: "1",
    icon: ClipboardList,
    title: "Request Your Free Quote",
    description:
      "Fill out our simple form or give us a call. We'll schedule a convenient time to assess your property.",
  },
  {
    number: "2",
    icon: Paintbrush,
    title: "Get Your Custom Plan",
    description:
      "We'll create a detailed proposal with design options and transparent pricing tailored to your needs and budget.",
  },
  {
    number: "3",
    icon: PartyPopper,
    title: "Enjoy Your New Landscape",
    description:
      "Our expert team brings your vision to life. Sit back and watch your outdoor space transform!",
  },
]

export function ProcessSection() {
  return (
    <section id="process" className="bg-primary py-16 md:py-20 scroll-mt-20">
      <div className="mx-auto max-w-6xl px-4">
        <div className="mb-12 text-center">
          <h2 className="mb-3 text-2xl font-bold text-primary-foreground md:text-3xl lg:text-4xl">
            How It Works
          </h2>
          <p className="mx-auto max-w-2xl text-primary-foreground/80">
            Getting started is easy. Three simple steps to your dream landscape.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {steps.map((step, index) => (
            <div key={step.number} className="relative text-center">
              <div className="mb-6 flex justify-center">
                <div className="relative">
                  <div className="flex h-20 w-20 items-center justify-center rounded-full bg-primary-foreground/10 backdrop-blur-sm">
                    <step.icon className="h-10 w-10 text-primary-foreground" />
                  </div>
                  <div className="absolute -top-2 -right-2 flex h-8 w-8 items-center justify-center rounded-full bg-accent text-sm font-bold text-accent-foreground">
                    {step.number}
                  </div>
                </div>
              </div>
              <h3 className="mb-3 text-xl font-semibold text-primary-foreground">
                {step.title}
              </h3>
              <p className="text-primary-foreground/70 leading-relaxed">
                {step.description}
              </p>
              {index < steps.length - 1 && (
                <div className="absolute right-0 top-10 hidden h-0.5 w-full translate-x-1/2 bg-primary-foreground/20 md:block" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
