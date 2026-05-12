"use client";

import { motion } from "framer-motion";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { TESTIMONIALS } from "@/lib/constants";

export function Testimonials() {
  return (
    <section
      id="testimonials"
      style={{ backgroundColor: "var(--bg)", padding: "80px 0" }}
      aria-labelledby="testi-title"
    >
      <div className="max-w-[1200px] mx-auto px-6 md:px-8 lg:px-10">

        <motion.div
          className="mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [.16,1,.3,1] }}
        >
          <SectionLabel>Client reviews</SectionLabel>
          <h2
            id="testi-title"
            className="font-display font-medium"
            style={{ fontSize: "clamp(2.074rem,1.87rem + 1.02vw,2.875rem)", color: "var(--fg)" }}
          >
            What our clients say
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {TESTIMONIALS.map((t, i) => (
            <motion.article
              key={t.name}
              className="rounded-2xl border p-8 flex flex-col gap-5 transition-all duration-200"
              style={{ backgroundColor: "var(--surface2)", borderColor: "var(--brd)" }}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: [.16,1,.3,1], delay: i * 0.1 }}
              whileHover={{ y: -2, boxShadow: "0 4px 24px rgba(26,25,22,.08)" }}
            >
              <blockquote
                className="font-display italic flex-1"
                style={{
                  fontSize: "clamp(1.2rem,1.13rem + .35vw,1.375rem)",
                  lineHeight: 1.5,
                  letterSpacing: "-.01em",
                  color: "var(--fg)",
                }}
              >
                &ldquo;{t.quote}&rdquo;
              </blockquote>

              <div className="flex items-center gap-3">
                <img
                  src={`https://picsum.photos/seed/${t.avatarSeed}/96/96`}
                  alt={`Portrait of ${t.name}`}
                  className="rounded-full object-cover flex-shrink-0"
                  style={{ width: 48, height: 48, filter: "grayscale(40%)" }}
                  width={48}
                  height={48}
                  loading="lazy"
                />
                <div>
                  <p className="text-sm font-semibold" style={{ color: "var(--fg)" }}>{t.name}</p>
                  <p className="text-xs mt-[2px]" style={{ color: "var(--muted)" }}>{t.role}</p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

      </div>
    </section>
  );
}
