import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "ghost";

interface BaseProps {
  variant?: Variant;
  full?: boolean;
  children: ReactNode;
  className?: string;
}

type ButtonProps = BaseProps & ButtonHTMLAttributes<HTMLButtonElement> & { as?: "button" };
type AnchorProps = BaseProps & AnchorHTMLAttributes<HTMLAnchorElement>   & { as: "a" };
type Props = ButtonProps | AnchorProps;

const base =
  "inline-flex items-center gap-2 px-5 py-3 text-sm font-medium rounded-md transition-all duration-200 whitespace-nowrap tracking-wide";

const variants: Record<Variant, string> = {
  primary:
    "bg-[var(--primary)] text-[var(--bg)] border border-[var(--primary)] hover:opacity-80 hover:-translate-y-px",
  ghost:
    "bg-transparent text-[var(--fg)] border border-[var(--brd)] hover:border-[var(--fg)] hover:-translate-y-px",
};

export function Button({ variant = "primary", full, className, children, as, ...rest }: Props) {
  const cls = cn(base, variants[variant], full && "w-full justify-center", className);

  if (as === "a") {
    return (
      <a className={cls} {...(rest as AnchorHTMLAttributes<HTMLAnchorElement>)}>
        {children}
      </a>
    );
  }
  return (
    <button className={cls} {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)}>
      {children}
    </button>
  );
}
