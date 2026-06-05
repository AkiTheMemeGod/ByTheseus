"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { Terminal, ExternalLink, Folder } from "lucide-react"
import { GithubIcon } from "@/components/icons"
import { Separator } from "@/components/ui/separator"

const footerLinks = [
  { label: "GitHub", href: "https://github.com/AkiTheMemeGod", icon: GithubIcon },
  { label: "Portfolio", href: "https://akashcodesalot.dev", icon: ExternalLink },
  { label: "Projects", href: "#projects", icon: Folder },
]

export function Footer() {
  return (
    <footer className="relative py-16 border-t border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center md:text-left"
          >
            <Link href="/" className="flex items-center gap-2 justify-center md:justify-start mb-3 group">
              <div className="relative flex h-8 w-8 items-center justify-center rounded-lg bg-accent/10 border border-accent/20 group-hover:border-accent/40 transition-colors">
                <Terminal className="h-4 w-4 text-accent" />
              </div>
              <span className="font-semibold text-foreground">ByTheseus</span>
            </Link>
            <p className="text-sm text-muted-foreground max-w-xs">
              Projects, experiments, and software by Akash.
            </p>
          </motion.div>

          {/* Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex items-center gap-6"
          >
            {footerLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                target={link.href.startsWith("http") ? "_blank" : undefined}
                rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                <link.icon className="h-4 w-4" />
                <span>{link.label}</span>
              </Link>
            ))}
          </motion.div>
        </div>

        <Separator className="my-8 bg-border" />

        {/* Bottom */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground"
        >
          <p>© {new Date().getFullYear()} ByTheseus. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Built with <span className="text-accent">Code</span> and <span className="text-accent">Tears</span>
          </p>
        </motion.div>
      </div>
    </footer>
  )
}
