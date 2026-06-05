"use client"
import Link from "next/link"
import { motion } from "framer-motion"
import { categories, getProjectsByCategory } from "@/lib/data"
import {
  Folder,
  Box,
  MessageSquare,
  Wrench,
  Shield,
  ArrowRight,
  Sparkles,
} from "lucide-react"

const categoryIcons: Record<string, typeof Folder> = {
  Platforms: Box,
  Communication: MessageSquare,
  "Automation & Tools": Wrench,
  Security: Shield,
  "Open Source": Sparkles,
}

const categoryMeta: Record<
  string,
  {
    description: string
  }
> = {
  Platforms: {
    description:
      "Backend systems, APIs, infrastructure, and developer platforms.",
  },
  Communication: {
    description:
      "Real-time messaging, email delivery, and collaboration tools.",
  },
  "Automation & Tools": {
    description:
      "Developer utilities, automation workflows, and productivity software.",
  },
  Security: {
    description:
      "Encryption, credential management, and secure data storage.",
  },
  "Open Source": {
    description:
      "AI, machine learning, experiments, and community-driven projects.",
  },
}

export function CategoriesSection() {
  return (
    <section className="relative py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-secondary/10 to-transparent" />

      <div className="relative container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-20"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary/30 px-4 py-2 text-sm text-muted-foreground mb-6">
            <Folder className="h-4 w-4 text-accent" />
            Software Ecosystem
          </div>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight">
            Areas of Focus
          </h2>

          <p className="mt-6 max-w-3xl mx-auto text-lg text-muted-foreground text-pretty">
            A collection of projects spanning AI, security, communication,
            automation, and developer tooling.
          </p>
        </motion.div>

        {/* Categories */}
        <div className="grid gap-8 lg:grid-cols-2">
          {categories.map((category, index) => {
            const Icon = categoryIcons[category] || Folder
            const categoryProjects = getProjectsByCategory(category)

            return (
              <motion.div
                key={category}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.08,
                }}
                className="
                  group
                  relative
                  overflow-hidden
                  rounded-3xl
                  border border-border
                  bg-card/40
                  backdrop-blur-xl
                  p-8
                  hover:border-accent/40
                  transition-all
                  duration-500
                  hover:-translate-y-1
                "
              >
                {/* Hover Glow */}
                <div
                  className="
                    absolute inset-0
                    opacity-0
                    group-hover:opacity-100
                    transition-opacity
                    duration-500
                    bg-gradient-to-br
                    from-accent/10
                    via-transparent
                    to-transparent
                  "
                />

                <div className="relative z-10">
                  {/* Top */}
                  <div className="flex items-start justify-between mb-6">
                    <div className="flex items-center gap-4">
                      <div
                        className="
                          flex h-16 w-16 items-center justify-center
                          rounded-2xl
                          border border-accent/20
                          bg-accent/10
                        "
                      >
                        <Icon className="h-8 w-8 text-accent" />
                      </div>

                      <div>
                        <div className="flex items-center gap-3">
                          <h3 className="text-2xl font-bold">
                            {category}
                          </h3>

                          <span
                            className="
                              rounded-full
                              bg-accent/10
                              px-2.5 py-1
                              text-xs
                              font-medium
                              text-accent
                            "
                          >
                            {categoryProjects.length}
                          </span>
                        </div>

                        <p className="mt-2 text-sm text-muted-foreground">
                          {categoryMeta[category]?.description}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Project Pills */}
                  <div className="flex flex-wrap gap-2 mb-8">
                    {categoryProjects.map((project) => (
                      <div
                        key={project.id}
                        className="
                          rounded-full
                          border border-border
                          bg-secondary/40
                          px-3 py-1.5
                          text-sm
                          text-foreground
                          transition-colors
                          hover:border-accent/30
                          hover:text-accent
                        "
                      >
                        {project.name}
                      </div>
                    ))}
                  </div>

                  {/* Footer */}
                    <Link
                      href="#projects"
                      className="flex items-center justify-between border-t border-border/50 pt-5 group/link">
                      <span className="text-sm text-muted-foreground">
                        {categoryProjects.length} project
                        {categoryProjects.length !== 1 ? "s" : ""}
                      </span>

                      <div
                        className="
                          flex items-center gap-2
                          text-sm font-medium
                          text-accent
                          transition-transform
                          group-hover/link:translate-x-1
                        "
                      >
                        Explore
                        <ArrowRight className="h-4 w-4" />
                      </div>
                    </Link>
                  </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}