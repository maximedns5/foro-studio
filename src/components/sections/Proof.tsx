"use client";

import { motion } from "framer-motion";
import { CLIENTS } from "@/lib/constants";

/* Duplicate for seamless loop */
const ITEMS = [...CLIENTS, ...CLIENTS];

export function Proof() {
  return (
    <section
      id="proof"
      className="overflow-hidden"
      style={{ backgroundColor: "var(--surface)", padding: "64px 0" }}
      aria-label="Clients who trust us"
    >
      <div className="max-w-[1200px] mx-auto px-6 md:px-8 lg:px-10 mb-8">
        <motion.p
          className="text-center text-xs font-semibold tracking-widest uppercase"
          style={{ color: "var(--muted)" }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Trusted by
        </motion.p>
      </div>

      <div className="overflow-hidden" aria-hidden="true">
        <div
          className="marquee-track flex gap-10 w-max"
          aria-hidden="true"
        >
          {ITEMS.map((name, i) => (
            <span
              key={i}
              className="font-display text-lg font-medium flex-shrink-0 whitespace-nowrap transition-opacity duration-200 opacity-35 hover:opacity-80"
              style={{ letterSpacing: "-.02em", color: "var(--fg)" }}
            >
              {name}
              {i < ITEMS.length - 1 && (
                <span style={{ color: "var(--accent)", opacity: .5, marginLeft: 40 }}>·</span>
              )}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
