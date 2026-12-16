import type { Metadata } from "next";
import { Buying } from "@/components/blocks/Buying";
import { Closing } from "@/components/blocks/Closing";
import { CloudFlow } from "@/components/blocks/CloudFlow";
import { ProductTiles } from "@/components/blocks/ProductTiles";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Headline } from "@/components/ui/Heading";
import { Lead } from "@/components/ui/Lead";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHead } from "@/components/ui/SectionHead";
import { Slide } from "@/components/ui/Slide";
import { cloud } from "@/content/cloud";

export const metadata: Metadata = {
  title: cloud.meta.title,
  description: cloud.meta.description,
  alternates: { canonical: "/cloud/" },
};

type Item = { readonly title: string; readonly body: string };

function Items({ items, columns }: { items: readonly Item[]; columns: string }) {
  return (
    <Reveal stagger={0.06} className={`grid gap-10 sm:grid-cols-2 ${columns}`}>
      {items.map((item) => (
        <div key={item.title} className="grid content-start gap-3 border-t border-[var(--line)] pt-6">
          <Headline level={3}>{item.title}</Headline>
          <p className="text-[var(--ink-2)]">{item.body}</p>
        </div>
      ))}
    </Reveal>
  );
}

export default function CloudPage() {
  return (
    <main>
      <Slide tone="light" className="!pt-16 md:!pt-24">
        <Container className="grid gap-16 md:gap-20">
          <Reveal duration={0.9} immediate className="mx-auto grid max-w-4xl justify-items-center gap-6 text-center">
            <Eyebrow>{cloud.hero.eyebrow}</Eyebrow>
            <Headline level={1}>{cloud.hero.headline}</Headline>
            <Lead className="mx-auto">{cloud.hero.lead}</Lead>
          </Reveal>
          <CloudFlow />
        </Container>
      </Slide>

      <Slide tone="grey">
        <Container className="grid gap-14">
          <Reveal><SectionHead eyebrow={cloud.how.eyebrow} headline={cloud.how.headline} /></Reveal>
          <Items items={cloud.how.items} columns="lg:grid-cols-4" />
        </Container>
      </Slide>

      <Slide tone="dark">
        <Container className="grid gap-14">
          <Reveal><SectionHead eyebrow={cloud.yours.eyebrow} headline={cloud.yours.headline} /></Reveal>
          <Items items={cloud.yours.items} columns="lg:grid-cols-3" />
        </Container>
      </Slide>

      <Slide tone="light">
        <Container className="grid gap-14">
          <Reveal><SectionHead eyebrow={cloud.family.eyebrow} headline={cloud.family.headline} lead={cloud.family.lead} /></Reveal>
          <ProductTiles />
        </Container>
      </Slide>

      <Slide tone="grey">
        <Container>
          <Reveal>
            <SectionHead center eyebrow={cloud.ask.eyebrow} headline={cloud.ask.headline} lead={cloud.ask.lead} />
          </Reveal>
        </Container>
      </Slide>

      <Buying />

      <Closing headline={cloud.closing.headline} body={cloud.closing.body} tone="grey" />
    </main>
  );
}
