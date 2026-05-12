"use client";

import { motion, type Variants } from "framer-motion";
import { PenTool, FileText, Search, ShieldCheck } from "lucide-react";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { SERVICES } from "@/lib/constants";

const ICONS: Record<string, React.ReactNode> = {
  "pen-tool":  <PenTool  size={20} aria-hidden="true" />,
  "file-text": <FileText size={20} aria-hidden="true" />,
  "search":    <Search   size={20} aria-hidden="true" />,
};

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

const cardVariants: Variants = {
  hidden:  { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.6, ease: EASE, delay: i * 0.1 },
  }),
};

export function Services() {
  return (
    <section
      id="services"
      style={{ backgroundColor: "var(--bg)", padding: "80px 0" }}
      aria-labelledby="services-title"
    >
      <div className="max-w-[1200px] mx-auto px-6 md:px-8 lg:px-10">

        {/* Header */}
        <motion.div
          className="mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [.16,1,.3,1] }}
        >
          <SectionLabel>Our services</SectionLabel>
          <h2
            id="services-title"
            className="font-display font-medium"
            style={{ fontSize: "clamp(2.074rem,1.87rem + 1.02vw,2.875rem)", color: "var(--fg)" }}
          >
            What we do
          </h2>
          <p className="mt-4 text-lg leading-relaxed max-w-[560px]" style={{ color: "var(--muted)" }}>
            Every project is built from scratch. No templates, no shortcuts — only sites that are truly yours.
          </p>
        </motion.div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">

          {SERVICES.map((service, i) => (
            <motion.article
              key={service.title}
              custom={i}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="rounded-2xl border p-8 transition-all duration-200 hover:-translate-y-[2px]"
              style={{
                backgroundColor: "var(--surface2)",
                borderColor: "var(--brd)",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.boxShadow = "0 4px 24px rgba(26,25,22,.08)")}
              onMouseLeave={(e) => (e.currentTarget.style.boxShadow = "none")}
            >
              <div
                className="w-10 h-10 flex items-center justify-center rounded-md border mb-5"
                style={{ background: "var(--bg)", borderColor: "var(--brd)", color: "var(--accent)" }}
              >
                {ICONS[service.icon]}
              </div>
              <h3
                className="font-display font-medium mb-3"
                style={{ fontSize: "clamp(1.44rem,1.34rem + .5vw,1.75rem)", color: "var(--fg)" }}
              >
                {service.title}
              </h3>
              <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
                {service.description}
              </p>
            </motion.article>
          ))}

          {/* Guarantee card — full width */}
          <motion.article
            className="md:col-span-3 rounded-2xl border p-8 flex flex-col md:flex-row md:items-center md:justify-between gap-5 md:gap-8 transition-all duration-200 hover:-translate-y-[2px]"
            style={{ backgroundColor: "var(--primary)", borderColor: "var(--primary)", color: "var(--bg)" }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [.16,1,.3,1], delay: 0.3 }}
            onMouseEnter={(e) => (e.currentTarget.style.boxShadow = "0 8px 48px rgba(26,25,22,.12)")}
            onMouseLeave={(e) => (e.currentTarget.style.boxShadow = "none")}
          >
            <div>
              <h3
                className="font-display font-medium"
                style={{ fontSize: "clamp(1.728rem,1.58rem + .74vw,2.25rem)", color: "inherit" }}
              >
                Delivered in 10 working days — or your money back.
              </h3>
              <p className="mt-2 text-base" style={{ opacity: .65 }}>
                We commit contractually to deadlines. If we miss them, you receive a full refund. No conditions, no discussion.
              </p>
            </div>
            <div
              className="flex-shrink-0 inline-flex items-center gap-2 px-5 py-3 rounded-md text-sm font-bold"
              style={{ background: "var(--accent)", color: "#1a1916" }}
            >
              <ShieldCheck size={16} aria-hidden="true" />
              Guaranteed
            </div>
          </motion.article>

        </div>
      </div>
    </section>
  );
}
