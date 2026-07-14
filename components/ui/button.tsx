import Link from "next/link";
import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from "react";
import { cn } from "@/lib/utils";

const baseStyles =
  "inline-flex items-center justify-center gap-2 rounded-full border text-sm font-medium transition duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60 disabled:pointer-events-none disabled:opacity-50";

const variantStyles = {
  primary:
    "border-accent/40 bg-accent text-black shadow-glow hover:-translate-y-0.5 hover:bg-[#90ffb8]",
  secondary:
    "border-white/10 bg-white/5 text-white hover:-translate-y-0.5 hover:border-accent/40 hover:bg-accent-soft",
  ghost: "border-transparent bg-transparent text-white hover:bg-white/5"
};

const sizeStyles = {
  md: "px-5 py-3",
  lg: "px-6 py-3.5"
};

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: keyof typeof variantStyles;
  size?: keyof typeof sizeStyles;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { className, variant = "primary", size = "md", ...props },
  ref
) {
  return <button ref={ref} className={cn(baseStyles, variantStyles[variant], sizeStyles[size], className)} {...props} />;
});

interface ButtonLinkProps {
  href: string;
  children: ReactNode;
  className?: string;
  variant?: keyof typeof variantStyles;
  size?: keyof typeof sizeStyles;
  target?: string;
  rel?: string;
}

export function ButtonLink({
  href,
  children,
  className,
  variant = "primary",
  size = "md",
  target,
  rel
}: ButtonLinkProps) {
  return (
    <Link
      href={href}
      target={target}
      rel={rel}
      className={cn(baseStyles, variantStyles[variant], sizeStyles[size], className)}
    >
      {children}
    </Link>
  );
}
