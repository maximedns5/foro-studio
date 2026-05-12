"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { PROJECTS } from "@/lib/constants";

function ProjectCard({ project, delay }: { project: (typeof PROJECTS)[number]; delay: number }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.article
      className="rounded-2xl border overflow-hidden transition-all duration-200"
      style={{ backgroundColor: "var(--surface2)", borderColor: "var(--brd)" }}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, ease: [.16,1,.3,1], delay }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      whileHover={{ y: -2, boxShadow: "0 8px 48px rgba(26,25,22,.12)" }}
    >
      {/* Image */}
      <div className="overflow-hidden" style={{ aspectRatio: "16/10" }}>
        <img
          src={`https://picsum.photos/seed/${project.seed}/800/500`}
          alt={`Website mockup for ${project.title}`}
          className="w-full h-full object-cover transition-all duration-500"
          style={{ filter: hovered ? "grayscale(0%)" : "grayscale(80%)" }}
          width={800}
          height={500}
          loading="lazy"
        />
      </div>

      {/* Body */}
      <div className="p-6">
        <span
          className="text-xs font-semibold tracking-widest uppercase mb-2 block"
          style={{ color: "var(--accent)" }}
        >
          {project.tag}
        </span>
        <h3
          className="font-display font-medium mb-3"
          style={{ fontSize: "clamp(1.44rem,1.34rem + .5vw,1.75rem)", color: "var(--fg)" }}
        >
          {project.title}
        </h3>
        <a
          href="#"
          className="inline-flex items-center gap-2 text-sm font-medium transition-colors duration-150"
          style={{ color: "var(--muted)" }}
          aria-label={`View ${project.title} project (demo link)`}
          onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = "var(--fg)")}
          onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = "var(--muted)")}
        >
          View project
          <ArrowRight size={14} aria-hidden="true" />
        </a>
      </div>
    </motion.article>
  );
}

export function Portfolio() {
  return (
    <section
      id="work"
      style={{ backgroundColor: "var(--bg)", padding: "80px 0" }}
      aria-labelledby="work-title"
    >
      <div className="max-w-[1200px] mx-auto px-6 md:px-8 lg:px-10">

        <motion.div
          className="mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [.16,1,.3,1] }}
        >
          <SectionLabel>Portfolio</SectionLabel>
          <h2
            id="work-title"
            className="font-display font-medium"
            style={{ fontSize: "clamp(2.074rem,1.87rem + 1.02vw,2.875rem)", color: "var(--fg)" }}
          >
            Our latest work
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {PROJECTS.map((project, i) => (
            <ProjectCard key={project.seed} project={project} delay={i * 0.1} />
          ))}
        </div>

      </div>
    </section>
  );
}
