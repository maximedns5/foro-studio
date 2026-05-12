import { FOOTER_NAV } from "@/lib/constants";

export function Footer() {
  return (
    <footer
      className="border-t pt-16 pb-8"
      style={{ backgroundColor: "var(--surface)", borderColor: "var(--div)" }}
    >
      <div className="max-w-[1200px] mx-auto px-6 md:px-8 lg:px-10">

        {/* Top grid */}
        <div className="grid grid-cols-1 md:grid-cols-[2fr_1fr_1fr_1fr] gap-10 md:gap-8 mb-12">

          {/* Brand */}
          <div className="flex flex-col gap-4">
            <a href="#" className="flex items-center gap-3" aria-label="Forō Studio — home">
              <svg width="30" height="30" viewBox="0 0 30 30" fill="none" aria-hidden="true">
                <rect x="1" y="1" width="12" height="12" rx="2" fill="currentColor" />
                <rect x="15" y="1" width="14" height="14" rx="3" fill="#c8a96e" />
                <rect x="1" y="15" width="14" height="14" rx="3" fill="#c8a96e" opacity=".35" />
                <rect x="17" y="17" width="12" height="12" rx="2" fill="currentColor" opacity=".4" />
              </svg>
              <span
                className="font-display text-xl font-medium"
                style={{ letterSpacing: "-.035em", color: "var(--fg)" }}
              >
                For<span style={{ color: "var(--accent)" }}>ō</span> Studio
              </span>
            </a>
            <p className="text-sm max-w-[260px] leading-relaxed" style={{ color: "var(--muted)" }}>
              Premium websites for independent professionals who want an online presence worthy of their expertise.
            </p>
          </div>

          {/* Navigate */}
          <div>
            <h4
              className="text-xs font-semibold tracking-widest uppercase mb-4"
              style={{ color: "var(--muted)" }}
            >
              Navigate
            </h4>
            <ul className="flex flex-col gap-3">
              {FOOTER_NAV.navigate.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="footer-link"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4
              className="text-xs font-semibold tracking-widest uppercase mb-4"
              style={{ color: "var(--muted)" }}
            >
              Legal
            </h4>
            <ul className="flex flex-col gap-3">
              {FOOTER_NAV.legal.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    className="footer-link"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Follow */}
          <div>
            <h4
              className="text-xs font-semibold tracking-widest uppercase mb-4"
              style={{ color: "var(--muted)" }}
            >
              Follow
            </h4>
            <ul className="flex flex-col gap-3">
              {FOOTER_NAV.follow.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    className="footer-link"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* Divider */}
        <div className="h-px mb-8" style={{ background: "var(--div)" }} />

        {/* Bottom */}
        <div
          className="flex flex-col md:flex-row md:justify-between gap-2 items-center md:items-start text-center md:text-left"
        >
          <p className="text-xs" style={{ color: "var(--muted)" }}>
            © 2026 Forō Studio — All rights reserved. Company no. 123 456 789
          </p>
          <p className="text-xs" style={{ color: "var(--muted)", opacity: .6 }}>
            Website built by Forō Studio
          </p>
        </div>

      </div>
    </footer>
  );
}
