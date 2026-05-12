import type { ReactNode } from "react";

export function SectionLabel({ children, center }: { children: ReactNode; center?: boolean }) {
  return (
    <div
      className="inline-flex items-center gap-2 mb-4 text-xs font-semibold tracking-widest uppercase"
      style={{ color: "var(--accent)", justifyContent: center ? "center" : undefined }}
    >
      <span style={{ width: 16, height: 1, background: "var(--accent)", display: "block", flexShrink: 0 }} />
      {children}
    </div>
  );
}
