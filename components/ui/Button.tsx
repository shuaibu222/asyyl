import type { ReactNode } from "react";
import { site } from "@/content/site";

type ButtonProps = {
  children: ReactNode;
  variant: "primary";
  /** A path, a full URL, or "whatsapp" for the default WhatsApp message. */
  href: string;
  size?: "sm" | "md" | "big";
  className?: string;
};

export function Button({ children, variant, href, size = "md", className = "" }: ButtonProps) {
  const resolvedHref = href === "whatsapp" ? site.contact.whatsappUrl : href;
  const external = resolvedHref.startsWith("http");
  const sizeClass = size === "md" ? "" : `btn-${size}`;

  return (
    <a
      className={`btn btn-${variant} ${sizeClass} ${className}`}
      href={resolvedHref}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener" : undefined}
    >
      {children}
    </a>
  );
}
