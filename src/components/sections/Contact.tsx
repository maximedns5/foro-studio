"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { MapPin, Mail, Clock, Phone, Check } from "lucide-react";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Button } from "@/components/ui/Button";
import { CONTACT_INFO, SECTORS } from "@/lib/constants";

const ICONS: Record<string, React.ReactNode> = {
  "map-pin": <MapPin size={16} aria-hidden="true" />,
  "mail":    <Mail   size={16} aria-hidden="true" />,
  "clock":   <Clock  size={16} aria-hidden="true" />,
  "phone":   <Phone  size={16} aria-hidden="true" />,
};

interface FormErrors {
  firstName?: string;
  lastName?: string;
  email?: string;
  sector?: string;
  rgpd?: string;
}

const inputClass =
  "w-full rounded-md border px-4 py-3 text-sm outline-none transition-all duration-150";

function isValidEmail(v: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
}

export function Contact() {
  const [errors, setErrors]       = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  function validate(data: FormData): FormErrors {
    const e: FormErrors = {};
    if (!String(data.get("firstName") ?? "").trim()) e.firstName = "Please enter your first name.";
    if (!String(data.get("lastName")  ?? "").trim()) e.lastName  = "Please enter your last name.";
    if (!isValidEmail(String(data.get("email") ?? ""))) e.email = "Please enter a valid email address.";
    if (!String(data.get("sector") ?? "")) e.sector = "Please select your sector.";
    if (!data.get("rgpd")) e.rgpd = "Please accept the privacy policy to continue.";
    return e;
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const errs = validate(data);
    setErrors(errs);
    if (Object.keys(errs).length === 0) setSubmitted(true);
  }

  const inputStyle = (field: keyof FormErrors) => ({
    backgroundColor: "var(--input-bg)",
    borderColor: errors[field] ? "#d94f4f" : "var(--brd)",
    color: "var(--fg)",
    fontFamily: '"Satoshi", -apple-system, sans-serif',
  });

  return (
    <section
      id="contact"
      style={{ backgroundColor: "var(--surface)", padding: "80px 0" }}
      aria-labelledby="contact-title"
    >
      <div className="max-w-[1200px] mx-auto px-6 md:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-[3fr_2fr] gap-16 lg:gap-20">

          {/* ── Form column ── */}
          <div>
            <motion.div
              className="mb-8"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: [.16,1,.3,1] }}
            >
              <SectionLabel>Let&apos;s talk</SectionLabel>
              <h2
                id="contact-title"
                className="font-display font-medium"
                style={{ fontSize: "clamp(2.074rem,1.87rem + 1.02vw,2.875rem)", color: "var(--fg)" }}
              >
                Tell us about your project
              </h2>
              <p className="mt-3 text-base leading-relaxed" style={{ color: "var(--muted)" }}>
                Book a free 30-minute discovery call. No commitment. We respond within 24 business hours.
              </p>
            </motion.div>

            {/* Success state */}
            {submitted ? (
              <motion.div
                className="flex flex-col items-center gap-5 text-center py-12"
                initial={{ opacity: 0, scale: .95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, ease: [.16,1,.3,1] }}
                role="status"
                aria-live="polite"
              >
                <div
                  className="w-14 h-14 rounded-full flex items-center justify-center animate-pop"
                  style={{ background: "rgba(200,169,110,.15)", color: "var(--accent)" }}
                >
                  <Check size={26} aria-hidden="true" />
                </div>
                <h3
                  className="font-display font-medium"
                  style={{ fontSize: "clamp(1.728rem,1.58rem + .74vw,2.25rem)", color: "var(--fg)" }}
                >
                  Request sent!
                </h3>
                <p className="max-w-[360px]" style={{ color: "var(--muted)" }}>
                  Thank you for reaching out. We&apos;ll get back to you within 24 business hours to schedule your free discovery call.
                </p>
              </motion.div>
            ) : (
              <motion.form
                onSubmit={handleSubmit}
                className="flex flex-col gap-5"
                noValidate
                aria-label="Contact form"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, ease: [.16,1,.3,1], delay: 0.1 }}
              >
                {/* Name row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-2">
                    <label htmlFor="firstName" className="text-sm font-medium" style={{ color: "var(--fg)" }}>
                      First name
                    </label>
                    <input
                      id="firstName" name="firstName" type="text"
                      placeholder="Marie" autoComplete="given-name"
                      className={inputClass}
                      style={inputStyle("firstName")}
                      aria-invalid={!!errors.firstName}
                      aria-describedby={errors.firstName ? "err-firstName" : undefined}
                    />
                    {errors.firstName && (
                      <span id="err-firstName" className="text-xs" style={{ color: "#d94f4f" }} role="alert">
                        {errors.firstName}
                      </span>
                    )}
                  </div>
                  <div className="flex flex-col gap-2">
                    <label htmlFor="lastName" className="text-sm font-medium" style={{ color: "var(--fg)" }}>
                      Last name
                    </label>
                    <input
                      id="lastName" name="lastName" type="text"
                      placeholder="Dupont" autoComplete="family-name"
                      className={inputClass}
                      style={inputStyle("lastName")}
                      aria-invalid={!!errors.lastName}
                      aria-describedby={errors.lastName ? "err-lastName" : undefined}
                    />
                    {errors.lastName && (
                      <span id="err-lastName" className="text-xs" style={{ color: "#d94f4f" }} role="alert">
                        {errors.lastName}
                      </span>
                    )}
                  </div>
                </div>

                {/* Email */}
                <div className="flex flex-col gap-2">
                  <label htmlFor="email" className="text-sm font-medium" style={{ color: "var(--fg)" }}>
                    Email
                  </label>
                  <input
                    id="email" name="email" type="email"
                    placeholder="marie.dupont@example.com" autoComplete="email"
                    className={inputClass}
                    style={inputStyle("email")}
                    aria-invalid={!!errors.email}
                    aria-describedby={errors.email ? "err-email" : undefined}
                  />
                  {errors.email && (
                    <span id="err-email" className="text-xs" style={{ color: "#d94f4f" }} role="alert">
                      {errors.email}
                    </span>
                  )}
                </div>

                {/* Sector */}
                <div className="flex flex-col gap-2">
                  <label htmlFor="sector" className="text-sm font-medium" style={{ color: "var(--fg)" }}>
                    Profession / Sector
                  </label>
                  <select
                    id="sector" name="sector"
                    className={inputClass}
                    style={{
                      ...inputStyle("sector"),
                      appearance: "none",
                      WebkitAppearance: "none",
                      backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%236b6a66' stroke-width='2'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E")`,
                      backgroundRepeat: "no-repeat",
                      backgroundPosition: "right 16px center",
                      paddingRight: 40,
                      cursor: "pointer",
                    }}
                    aria-invalid={!!errors.sector}
                    aria-describedby={errors.sector ? "err-sector" : undefined}
                    defaultValue=""
                  >
                    <option value="" disabled hidden>— Select your sector</option>
                    {SECTORS.map((s) => (
                      <option key={s.value} value={s.value}>{s.label}</option>
                    ))}
                  </select>
                  {errors.sector && (
                    <span id="err-sector" className="text-xs" style={{ color: "#d94f4f" }} role="alert">
                      {errors.sector}
                    </span>
                  )}
                </div>

                {/* Message */}
                <div className="flex flex-col gap-2">
                  <label htmlFor="message" className="text-sm font-medium" style={{ color: "var(--fg)" }}>
                    Message{" "}
                    <span className="font-normal" style={{ color: "var(--muted)" }}>(optional)</span>
                  </label>
                  <textarea
                    id="message" name="message"
                    placeholder="Briefly describe your practice and what you're looking for…"
                    rows={4}
                    className={inputClass}
                    style={{ backgroundColor: "var(--input-bg)", borderColor: "var(--brd)", color: "var(--fg)", resize: "vertical", fontFamily: '"Satoshi", -apple-system, sans-serif' }}
                  />
                </div>

                {/* RGPD */}
                <div className="flex flex-col gap-1">
                  <label className="flex items-start gap-3 cursor-pointer">
                    <input
                      type="checkbox" name="rgpd"
                      className="mt-[2px] w-[18px] h-[18px] flex-shrink-0"
                      style={{ accentColor: "var(--accent)" }}
                      aria-invalid={!!errors.rgpd}
                      aria-describedby={errors.rgpd ? "err-rgpd" : undefined}
                    />
                    <span className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
                      I agree that my data will be used to process my request, in accordance with the{" "}
                      <a href="#" style={{ color: "var(--fg)", textDecoration: "underline" }}>privacy policy</a>{" "}
                      of Forō Studio.
                    </span>
                  </label>
                  {errors.rgpd && (
                    <span id="err-rgpd" className="text-xs ml-[30px]" style={{ color: "#d94f4f" }} role="alert">
                      {errors.rgpd}
                    </span>
                  )}
                </div>

                {/* Submit */}
                <Button type="submit" full className="text-base py-4">
                  Send my request →
                </Button>

              </motion.form>
            )}
          </div>

          {/* ── Info aside ── */}
          <motion.aside
            className="flex flex-col gap-8"
            aria-label="Contact information"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [.16,1,.3,1], delay: 0.2 }}
          >
            <div>
              <h3
                className="font-display font-medium mb-2"
                style={{ fontSize: "clamp(1.44rem,1.34rem + .5vw,1.75rem)", color: "var(--fg)" }}
              >
                Forō Studio
              </h3>
              <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
                A specialist agency creating premium websites for independent professionals and small businesses.
              </p>
            </div>

            <div className="flex flex-col gap-5">
              {CONTACT_INFO.map((item) => (
                <div key={item.label} className="flex items-start gap-4">
                  <div
                    className="w-9 h-9 flex-shrink-0 flex items-center justify-center rounded-md border"
                    style={{ background: "var(--bg)", borderColor: "var(--brd)", color: "var(--accent)" }}
                  >
                    {ICONS[item.icon]}
                  </div>
                  <div>
                    <p className="text-xs font-semibold tracking-widest uppercase" style={{ color: "var(--muted)" }}>
                      {item.label}
                    </p>
                    <p className="text-sm mt-[2px]" style={{ color: "var(--fg)" }}>{item.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.aside>

        </div>
      </div>
    </section>
  );
}
