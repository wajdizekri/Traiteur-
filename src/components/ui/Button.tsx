import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

type Variant = "primary" | "gold" | "outline" | "ghost" | "light";
type Size = "sm" | "md" | "lg";

const base =
  "group inline-flex items-center justify-center gap-2 rounded-full font-semibold whitespace-nowrap transition-all duration-300 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-gold/30 active:scale-[0.98]";

const variants: Record<Variant, string> = {
  primary: "bg-forest text-ivory shadow-soft hover:bg-olive hover:-translate-y-0.5 hover:shadow-card",
  gold: "bg-gold text-forest-deep shadow-soft hover:bg-gold-light hover:-translate-y-0.5 hover:shadow-card",
  outline:
    "border border-forest/25 bg-ivory/70 text-forest backdrop-blur hover:border-gold hover:bg-ivory hover:-translate-y-0.5",
  ghost: "text-forest hover:text-gold",
  light: "border border-ivory/40 text-ivory hover:bg-ivory hover:text-forest",
};

const sizes: Record<Size, string> = {
  sm: "px-4 py-2 text-xs",
  md: "px-6 py-3 text-sm",
  lg: "px-7 py-3.5 text-[0.95rem]",
};

export function buttonClass(variant: Variant = "primary", size: Size = "md", extra = "") {
  return `${base} ${variants[variant]} ${sizes[size]} ${extra}`;
}

type LinkButtonProps = Omit<ComponentProps<typeof Link>, "className"> & {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: ReactNode;
};

export function LinkButton({ variant = "primary", size = "md", className = "", children, ...rest }: LinkButtonProps) {
  return (
    <Link className={buttonClass(variant, size, className)} {...rest}>
      {children}
    </Link>
  );
}
