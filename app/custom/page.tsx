import type { Metadata } from "next";
import { Closing } from "@/components/blocks/Closing";
import { Container } from "@/components/ui/Container";
import { Headline } from "@/components/ui/Heading";
import { Lead } from "@/components/ui/Lead";
import { Reveal } from "@/components/ui/Reveal";
import { Rows } from "@/components/ui/Rows";
import { Section } from "@/components/ui/Section";
import { Slide } from "@/components/ui/Slide";
import { custom } from "@/content/custom";

export const metadata: Metadata = {
  title: custom.meta.title,
  description: custom.meta.description,
  alternates: { canonical: "/custom/" },
};

export default function CustomPage() {
  return (
    <main>
      <Slide tone="grey" className="!pt-[clamp(3rem,7vw,6rem)]">
        <Container>
          <Reveal duration={0.9} immediate className="grid gap-8">
            <Headline level={1}>{custom.hero.headline}</Headline>
            <Lead>{custom.hero.tagline}</Lead>
            <p className="max-w-[40em]">{custom.hero.lead}</p>
          </Reveal>
        </Container>
      </Slide>

      <Section tone="light" headline={custom.build.headline} lead={custom.build.lead}>
        <Reveal><Rows items={custom.build.items} /></Reveal>
      </Section>

      <Section tone="grey" headline={custom.how.headline} lead={custom.how.lead}>
        <Reveal><Rows items={custom.how.items} numbered /></Reveal>
      </Section>

      <Section tone="dark" headline={custom.yours.headline}>
        <Reveal><Rows items={custom.yours.items} /></Reveal>
      </Section>

      <Section tone="light" headline={custom.pay.headline} lead={custom.pay.lead} />

      <Closing headline={custom.closing.headline} body={custom.closing.body} tone="grey" />
    </main>
  );
}
