"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { ExternalLink, Circle } from "lucide-react"
import { GithubIcon } from "@/components/icons"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import type { Project, ProjectStatus } from "@/lib/data"

const statusColors: Record<ProjectStatus, string> = {
  "Live": "text-emerald-400",
  "Active": "text-blue-400",
  "In Development": "text-amber-400",
  "Beta": "text-purple-400",
  "Archived": "text-muted-foreground",
}

interface ProjectCardProps {
  project: Project
  index: number
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group relative"
    >
      <div className="glass rounded-2xl p-6 h-full transition-all duration-300 hover:border-accent/30 group-hover:glow-effect-sm flex flex-col">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div>
            <h3 className="text-xl font-semibold text-foreground group-hover:text-accent transition-colors">
              {project.name}
            </h3>
            <div className="flex items-center gap-2 mt-1">
              <Circle className={`h-2 w-2 fill-current ${statusColors[project.status]}`} />
              <span className="text-xs text-muted-foreground">{project.status}</span>
            </div>
          </div>
        </div>

        {/* Description */}
        <p className="text-sm text-muted-foreground mb-4 flex-grow leading-relaxed">
          {project.description}
        </p>

        {/* Technologies */}
        <div className="flex flex-wrap gap-2 mb-6">
          {project.technologies.map((tech) => (
            <Badge
              key={tech}
              variant="secondary"
              className="bg-secondary/50 text-muted-foreground border border-border hover:border-accent/30 text-xs"
            >
              {tech}
            </Badge>
          ))}
        </div>

        {/* Actions */}
<div className="flex items-center gap-3 pt-4 border-t border-border">
  {project.liveUrl && (
    <Button
      asChild
      variant="outline"
      size="sm"
      className="flex-1 h-11 hover:border-accent/50 hover:text-accent"
    >
      <Link
        href={project.liveUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center"
      >
        Live
      </Link>
    </Button>
  )}

  <Button
    asChild
    variant="outline"
    size="sm"
    className="flex-1 h-11"
  >
    <Link
      href={project.githubUrl || "#"}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center justify-center"
    >
      <GithubIcon className="h-4 w-4 mr-2" />
      GitHub
    </Link>
  </Button>
</div>
      </div>
    </motion.article>
  )
}
