import type { AnchorHTMLAttributes, ReactNode } from "react";

type ButtonVariant =
  | "primary"
  | "dark"
  | "white"
  | "outline"
  | "ghost";

type ButtonSize = "sm" | "md";

type ButtonProps = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  children: ReactNode;
} & AnchorHTMLAttributes<HTMLAnchorElement>;

const VARIANTS: Record<ButtonVariant, string> = {
  primary: "bg-primary text-primary-foreground hover:opacity-90",
  dark: "bg-dark text-dark-foreground hover:opacity-90",
  white: "bg-white text-primary hover:opacity-90",
  outline:
    "bg-transparent border-2 border-white text-white hover:bg-white hover:text-primary",
  ghost: "bg-transparent text-primary hover:underline",
};

const SIZES: Record<ButtonSize, string> = {
  sm: "text-sm px-4 py-2",
  md: "text-base px-7 py-3",
};

/**
 * Link styled as a button — the design uses anchors for all CTAs. Pass an
 * `href` for real navigation; defaults to "#" so it remains keyboard focusable.
 */
export function Button({
  variant = "primary",
  size = "md",
  fullWidth = false,
  href = "#",
  className = "",
  children,
  ...props
}: ButtonProps) {
  return (
    <a
      href={href}
      className={[
        "inline-flex items-center justify-center gap-2 rounded-lg font-body font-medium",
        "transition-opacity focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
        VARIANTS[variant],
        SIZES[size],
        fullWidth ? "w-full" : "",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...props}
    >
      {children}
    </a>
  );
}
