"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { Button } from "@/components/ui/Button";

const ease = [0.16, 1, 0.3, 1] as const;

const fade = (delay = 0) => ({
  initial:  { opacity: 0, y: 24 },
  animate:  { opacity: 1, y: 0 },
  transition: { duration: 0.7, ease, delay },
});

export function Hero() {
  return (
    <section
      id="hero"
      className="relative flex items-center overflow-hidden"
      style={{
        minHeight: "100svh",
        paddingTop: "72px",
        backgroundColor: "var(--bg)",
      }}
      aria-labelledby="hero-title"
    >
      {/* Grain overlay */}
      <div
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.04'/%3E%3C/svg%3E\")",
        }}
      />

      <div className="relative max-w-[1200px] mx-auto px-6 md:px-8 lg:px-10 w-full py-16">
        <div className="grid grid-cols-1 lg:grid-cols-[55fr_45fr] gap-12 lg:gap-20 items-center">

          {/* ── Content ── */}
          <div className="flex flex-col gap-7">

            <motion.span
              className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest uppercase"
              style={{ color: "var(--muted)" }}
              {...fade(0)}
            >
              <span style={{ width: 24, height: 1, background: "var(--accent)", display: "block" }} />
              Web Agency · Paris
            </motion.span>

            <motion.h1
              id="hero-title"
              className="font-display font-medium"
              style={{
                fontSize: "clamp(3rem,2.2rem + 4vw,5.5rem)",
                lineHeight: 1.03,
                letterSpacing: "-.035em",
                color: "var(--fg)",
              }}
              {...fade(0.08)}
            >
              Your online presence,{" "}
              <em style={{ fontStyle: "italic", color: "var(--accent)" }}>finally</em>
              {" "}worthy of you.
            </motion.h1>

            <motion.p
              className="text-lg leading-relaxed max-w-[480px]"
              style={{ color: "var(--muted)" }}
              {...fade(0.16)}
            >
              We craft premium websites for professionals who want to look as good online as they are in real life.
            </motion.p>

            <motion.div className="flex flex-wrap gap-3" {...fade(0.22)}>
              <Button as="a" href="#work" variant="ghost">See our work</Button>
              <Button as="a" href="#contact">Get a free quote</Button>
            </motion.div>

            {/* Social proof */}
            <motion.div
              className="flex items-center gap-3 w-fit rounded-2xl px-4 py-3 border"
              style={{
                backgroundColor: "var(--surface2)",
                borderColor: "var(--brd)",
                boxShadow: "0 4px 24px rgba(26,25,22,.08)",
              }}
              {...fade(0.3)}
            >
              <div className="flex gap-[2px]" aria-label="5 out of 5 stars">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={14} fill="var(--accent)" stroke="var(--accent)" aria-hidden="true" />
                ))}
              </div>
              <p className="text-sm" style={{ color: "var(--muted)" }}>
                <strong style={{ color: "var(--fg)" }}>47+ professionals</strong> trust us
              </p>
            </motion.div>

          </div>

          {/* ── Visual ── */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: 32 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease, delay: 0.12 }}
          >
            {/* Decorative offset border */}
            <div
              className="absolute rounded-[20px] pointer-events-none"
              style={{
                inset: "-14px -14px 14px 14px",
                border: "1px solid var(--brd)",
                zIndex: -1,
              }}
            />
            <img
              src="https://picsum.photos/seed/foro-hero/1200/800"
              alt="Premium website mockup created by Forō Studio"
              className="w-full rounded-2xl object-cover"
              style={{
                aspectRatio: "4/3",
                filter: "grayscale(100%)",
                boxShadow: "0 8px 48px rgba(26,25,22,.12)",
                transition: "filter .6s ease",
              }}
              width={1200}
              height={800}
              loading="eager"
              onMouseEnter={(e) => ((e.currentTarget as HTMLImageElement).style.filter = "grayscale(20%)")}
              onMouseLeave={(e) => ((e.currentTarget as HTMLImageElement).style.filter = "grayscale(100%)")}
            />
            {/* Badge */}
            <div
              className="absolute bottom-[-12px] right-[-8px] text-xs font-bold leading-snug text-center uppercase tracking-wider rounded-md px-4 py-3"
              style={{
                background: "var(--accent)",
                color: "#1a1916",
                boxShadow: "0 4px 16px rgba(200,169,110,.3)",
                letterSpacing: ".06em",
              }}
            >
              10 days<br />Guaranteed
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
