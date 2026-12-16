import type { ReactNode } from "react";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Headline } from "@/components/ui/Heading";
import { Lead } from "@/components/ui/Lead";

type SectionHeadProps = {
  eyebrow?: ReactNode;
  headline: ReactNode;
  lead?: ReactNode;
  center?: boolean;
  className?: string;
};

/** The one heading pattern for a section: small label, big line, one short line under it. */
export function SectionHead({ eyebrow, headline, lead, center = false, className = "" }: SectionHeadProps) {
  return (
    <div className={`grid gap-5 ${center ? "justify-items-center text-center" : ""} ${className}`}>
      {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
      <Headline level={2} className={center ? "max-w-4xl" : "max-w-3xl"}>{headline}</Headline>
      {lead ? <Lead className={center ? "mx-auto" : ""}>{lead}</Lead> : null}
    </div>
  );
}
