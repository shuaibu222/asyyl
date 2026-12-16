import type { ReactNode } from "react";
import { site } from "@/content/site";

type ButtonProps = {
  children: ReactNode;
  variant: "primary" | "secondary";
  /** A path, a full URL, or "whatsapp" for the default WhatsApp message. */
  href: string;
  className?: string;
};

export function Button({ children, variant, href, className = "" }: ButtonProps) {
  const resolvedHref = href === "whatsapp" ? site.contact.whatsappUrl : href;
  const external = resolvedHref.startsWith("http");

  return (
    <a
      className={`btn btn-${variant} min-h-11 justify-center ${className}`}
      href={resolvedHref}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener" : undefined}
    >
      {children}
    </a>
  );
}
