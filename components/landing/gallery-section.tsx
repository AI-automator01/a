"use client"

import Image from "next/image"
import { useState } from "react"
import { ArrowRight } from "lucide-react"

const projects = [
  {
    id: 1,
    before: "/images/before-1.jpg",
    after: "/images/after-1.jpg",
    title: "Complete Backyard Transformation",
    location: "Oakville, ON",
  },
  {
    id: 2,
    before: "/images/before-1.jpg",
    after: "/images/project-1.jpg",
    title: "Front Yard Curb Appeal",
    location: "Burlington, ON",
  },
  {
    id: 3,
    before: "/images/before-1.jpg",
    after: "/images/project-2.jpg",
    title: "Patio & Hardscape Design",
    location: "Milton, ON",
  },
]

export function GallerySection() {
  const [activeSlider, setActiveSlider] = useState<{ [key: number]: number }>({
    1: 50,
    2: 50,
    3: 50,
  })

  return (
    <section id="gallery" className="bg-card py-16 md:py-20 scroll-mt-20">
      <div className="mx-auto max-w-6xl px-4">
        <div className="mb-12 text-center">
          <h2 className="mb-3 text-2xl font-bold text-foreground md:text-3xl lg:text-4xl text-balance">
            See Our Transformations
          </h2>
          <p className="mx-auto max-w-2xl text-muted-foreground">
            Drag the slider to see the before and after of our recent projects
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <div
              key={project.id}
              className="overflow-hidden rounded-xl border border-border shadow-sm"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={project.after}
                  alt={`${project.title} - After`}
                  fill
                  className="object-cover"
                />
                <div
                  className="absolute inset-0 overflow-hidden"
                  style={{ width: `${activeSlider[project.id]}%` }}
                >
                  <Image
                    src={project.before}
                    alt={`${project.title} - Before`}
                    fill
                    className="object-cover"
                  />
                </div>
                <div
                  className="absolute top-0 bottom-0 w-1 bg-primary-foreground shadow-lg cursor-ew-resize"
                  style={{ left: `${activeSlider[project.id]}%` }}
                >
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex h-8 w-8 items-center justify-center rounded-full bg-primary-foreground shadow-lg">
                    <ArrowRight className="h-4 w-4 text-foreground rotate-180" />
                    <ArrowRight className="h-4 w-4 text-foreground -ml-2" />
                  </div>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={activeSlider[project.id]}
                  onChange={(e) =>
                    setActiveSlider((prev) => ({
                      ...prev,
                      [project.id]: Number(e.target.value),
                    }))
                  }
                  className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
                  aria-label={`Compare before and after for ${project.title}`}
                />
                <div className="absolute bottom-2 left-2 rounded bg-foreground/80 px-2 py-1 text-xs font-medium text-primary-foreground">
                  Before
                </div>
                <div className="absolute bottom-2 right-2 rounded bg-primary px-2 py-1 text-xs font-medium text-primary-foreground">
                  After
                </div>
              </div>
              <div className="bg-background p-4">
                <h3 className="font-semibold text-foreground">
                  {project.title}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {project.location}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
