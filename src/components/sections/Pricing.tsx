"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Button } from "@/components/ui/Button";
import { PRICING_PLANS } from "@/lib/constants";

export function Pricing() {
  return (
    <section
      id="pricing"
      style={{ backgroundColor: "var(--surface)", padding: "80px 0" }}
      aria-labelledby="pricing-title"
    >
      <div className="max-w-[1200px] mx-auto px-6 md:px-8 lg:px-10">

        <motion.div
          className="mb-12 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [.16,1,.3,1] }}
        >
          <div className="flex justify-center">
            <SectionLabel center>Pricing</SectionLabel>
          </div>
          <h2
            id="pricing-title"
            className="font-display font-medium"
            style={{ fontSize: "clamp(2.074rem,1.87rem + 1.02vw,2.875rem)", color: "var(--fg)" }}
          >
            Transparent packages
          </h2>
          <p className="mt-4 text-lg max-w-[480px] mx-auto leading-relaxed" style={{ color: "var(--muted)" }}>
            No surprises. Everything is included from the first quote.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-start">
          {PRICING_PLANS.map((plan, i) => (
            <motion.article
              key={plan.name}
              className="relative rounded-2xl border p-8 flex flex-col gap-6 transition-all duration-200"
              style={{
                backgroundColor: "var(--surface2)",
                borderColor: plan.featured ? "var(--accent)" : "var(--brd)",
                borderWidth: plan.featured ? 2 : 1,
              }}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: [.16,1,.3,1], delay: i * 0.1 }}
              whileHover={{ y: -2, boxShadow: "0 8px 48px rgba(26,25,22,.12)" }}
              aria-label={plan.featured ? `${plan.name} — most popular` : plan.name}
            >
              {/* Featured badge */}
              {plan.featured && (
                <div
                  className="absolute -top-[13px] left-1/2 -translate-x-1/2 text-xs font-bold tracking-widest uppercase px-4 py-1 rounded-full whitespace-nowrap"
                  style={{ background: "var(--accent)", color: "#1a1916" }}
                >
                  Most popular
                </div>
              )}

              {/* Header */}
              <div>
                <h3
                  className="text-sm font-bold tracking-widest uppercase mb-3"
                  style={{ color: "var(--muted)" }}
                >
                  {plan.name}
                </h3>
                <div className="flex items-baseline gap-1">
                  <span
                    className="font-display font-medium leading-none"
                    style={{
                      fontSize: "clamp(2.488rem,2.17rem + 1.59vw,3.75rem)",
                      letterSpacing: "-.04em",
                      color: "var(--fg)",
                    }}
                  >
                    {plan.price}
                  </span>
                  <span
                    style={{
                      fontSize: "clamp(1.44rem,1.34rem + .5vw,1.75rem)",
                      color: "var(--muted)",
                    }}
                  >
                    €
                  </span>
                </div>
                <p className="text-xs mt-2" style={{ color: "var(--muted)" }}>
                  {plan.delivery}
                </p>
              </div>

              {/* Features */}
              <ul className="flex flex-col gap-3 flex-1" role="list">
                {plan.features.map((feat) => (
                  <li key={feat} className="flex items-center gap-3 text-sm" style={{ color: "var(--muted)" }}>
                    <Check size={15} style={{ color: "var(--accent)", flexShrink: 0 }} aria-hidden="true" />
                    {feat}
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <Button
                as="a"
                href="#contact"
                variant={plan.featured ? "primary" : "ghost"}
                full
              >
                Choose this plan
              </Button>
            </motion.article>
          ))}
        </div>

        <motion.p
          className="text-center mt-8 text-sm"
          style={{ color: "var(--muted)" }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          Monthly maintenance available from <strong style={{ color: "var(--fg)" }}>€89/month</strong> — updates, security & support included.
        </motion.p>

      </div>
    </section>
  );
}
