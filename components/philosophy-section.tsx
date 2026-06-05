"use client"

import { motion } from "framer-motion"
import { Ship } from "lucide-react"

export function PhilosophySection() {
  return (
    <section className="relative py-24 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-secondary/20 to-transparent" />
      
      {/* Decorative elements */}
      <div className="absolute top-1/2 left-0 w-64 h-64 bg-accent/10 rounded-full blur-[100px] -translate-y-1/2" />
      <div className="absolute top-1/2 right-0 w-64 h-64 bg-accent/5 rounded-full blur-[100px] -translate-y-1/2" />
      
      <div className="relative container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto text-center"
        >
          {/* Icon */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center justify-center w-16 h-16 rounded-2xl glass border-accent/20 mb-8"
          >
            <Ship className="h-8 w-8 text-accent" />
          </motion.div>

          {/* Title */}
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-8">
            The Ship Keeps Changing
          </h2>

          {/* Quote */}
          <div className="relative">
            <div className="absolute -top-4 -left-4 text-6xl text-accent/20 font-serif">&quot;</div>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed text-pretty px-8">
              Every project starts as an idea, evolves through countless iterations, and becomes something entirely different from where it began. By Theseus is a collection of those evolving creations.
            </p>
            <div className="absolute -bottom-8 -right-4 text-6xl text-accent/20 font-serif">&quot;</div>
          </div>

          {/* Decorative line */}
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="w-24 h-px bg-gradient-to-r from-transparent via-accent/50 to-transparent mx-auto mt-16"
          />
        </motion.div>
      </div>
    </section>
  )
}
