"use client";

import { motion } from "framer-motion";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { PROCESS_STEPS } from "@/lib/constants";

export function Process() {
  return (
    <section
      id="process"
      style={{ backgroundColor: "var(--surface)", padding: "80px 0" }}
      aria-labelledby="process-title"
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
          <SectionLabel>Our method</SectionLabel>
          <h2
            id="process-title"
            className="font-display font-medium"
            style={{ fontSize: "clamp(2.074rem,1.87rem + 1.02vw,2.875rem)", color: "var(--fg)" }}
          >
            How it works
          </h2>
        </motion.div>

        {/* Timeline */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 md:gap-6 relative">

          {/* Connecting line (desktop) */}
          <div
            className="hidden md:block absolute top-8 pointer-events-none"
            style={{
              left: "calc(12.5% + 20px)",
              right: "calc(12.5% + 20px)",
              height: 1,
              background: "var(--div)",
            }}
          />

          {PROCESS_STEPS.map((step, i) => (
            <motion.div
              key={step.number}
              className="flex flex-col md:flex-col flex-row md:flex-row gap-5 md:gap-4 items-start"
              style={{ flexDirection: "column" }}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: [.16,1,.3,1], delay: i * 0.1 }}
            >
              <motion.div
                className="font-display font-medium leading-none flex-shrink-0"
                style={{
                  fontSize: "clamp(2.488rem,2.17rem + 1.59vw,3.75rem)",
                  letterSpacing: "-.04em",
                  color: "var(--accent)",
                  opacity: .65,
                }}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: .65, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, ease: [.16,1,.3,1], delay: i * 0.1 + 0.15 }}
              >
                {step.number}
              </motion.div>
              <div>
                <h3
                  className="font-display font-medium mb-2"
                  style={{ fontSize: "clamp(1.2rem,1.13rem + .35vw,1.375rem)", color: "var(--fg)" }}
                >
                  {step.title}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}

        </div>
      </div>
    </section>
  );
}
