import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import { Headline } from "@/components/ui/Heading";
import { Lead } from "@/components/ui/Lead";
import { Reveal } from "@/components/ui/Reveal";
import { Slide } from "@/components/ui/Slide";

type SectionProps = {
  tone: "light" | "grey" | "dark" | "accent";
  /** A short title: 1 to 3 words. */
  headline: string;
  lead?: string;
  id?: string;
  children?: ReactNode;
};

/** A band with a big short title, an optional line under it, then its content. */
export function Section({ tone, headline, lead, id, children }: SectionProps) {
  return (
    <Slide tone={tone} id={id}>
      <Container className="grid gap-12 md:gap-14">
        <Reveal className="grid gap-6">
          <Headline level={2}>{headline}</Headline>
          {lead ? <Lead>{lead}</Lead> : null}
        </Reveal>
        {children}
      </Container>
    </Slide>
  );
}
