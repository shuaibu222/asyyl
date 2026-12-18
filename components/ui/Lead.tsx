import type { ReactNode } from "react";

type LeadProps = {
  children: ReactNode;
  className?: string;
};

/** The short line under a title: bigger than body text, never grey. */
export function Lead({ children, className = "" }: LeadProps) {
  return <p className={`max-w-[34em] text-lead font-semibold ${className}`}>{children}</p>;
}
