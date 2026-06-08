import Link from "next/link";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost" | "ghostLight" | "whatsapp";
type Size = "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-300 ease-[var(--ease-out-soft)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-coral-500 disabled:opacity-60 disabled:pointer-events-none";

const variants: Record<Variant, string> = {
  primary:
    "bg-coral-500 text-white shadow-soft hover:bg-coral-600 hover:-translate-y-0.5 hover:shadow-lift",
  secondary:
    "bg-navy-800 text-white shadow-soft hover:bg-navy-900 hover:-translate-y-0.5",
  ghost:
    "bg-transparent text-navy-800 ring-1 ring-inset ring-navy-200 hover:bg-navy-50",
  ghostLight:
    "bg-white/10 text-white ring-1 ring-inset ring-white/25 backdrop-blur-sm hover:bg-white/20 hover:-translate-y-0.5",
  whatsapp:
    "bg-[#25D366] text-white shadow-soft hover:brightness-95 hover:-translate-y-0.5",
};

const sizes: Record<Size, string> = {
  md: "px-5 py-2.5 text-sm",
  lg: "px-7 py-3.5 text-base",
};

type ButtonAsLink = {
  href: string;
  variant?: Variant;
  size?: Size;
} & Omit<ComponentProps<typeof Link>, "href">;

type ButtonAsButton = {
  href?: undefined;
  variant?: Variant;
  size?: Size;
} & ComponentProps<"button">;

export function Button({
  variant = "primary",
  size = "md",
  className,
  ...props
}: ButtonAsLink | ButtonAsButton) {
  const classes = cn(base, variants[variant], sizes[size], className);

  if (props.href !== undefined) {
    const { href, ...rest } = props as ButtonAsLink;
    const external = href.startsWith("http") || href.startsWith("tel:");
    return (
      <Link
        href={href}
        className={classes}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        {...rest}
      />
    );
  }

  return <button className={classes} {...(props as ButtonAsButton)} />;
}
