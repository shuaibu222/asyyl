import type { Metadata } from "next";
import { Closing } from "@/components/blocks/Closing";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Headline } from "@/components/ui/Heading";
import { Lead } from "@/components/ui/Lead";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHead } from "@/components/ui/SectionHead";
import { Slide } from "@/components/ui/Slide";
import { custom } from "@/content/custom";

export const metadata: Metadata = {
  title: custom.meta.title,
  description: custom.meta.description,
  alternates: { canonical: "/custom/" },
};

type Item = { readonly title: string; readonly body: string };

function Items({ items, columns, numbered = false }: { items: readonly Item[]; columns: string; numbered?: boolean }) {
  return (
    <Reveal stagger={0.06} className={`grid gap-10 sm:grid-cols-2 ${columns}`}>
      {items.map((item, index) => (
        <div key={item.title} className="grid content-start gap-3 border-t border-[var(--line)] pt-6">
          {numbered ? <span className="font-display text-h3 font-semibold text-[var(--ink-2)]">{index + 1}</span> : null}
          <Headline level={3}>{item.title}</Headline>
          <p className="text-[var(--ink-2)]">{item.body}</p>
        </div>
      ))}
    </Reveal>
  );
}

export default function CustomPage() {
  return (
    <main>
      <Slide tone="light" className="!pt-16 md:!pt-24">
        <Container>
          <Reveal duration={0.9} immediate className="mx-auto grid max-w-4xl justify-items-center gap-6 text-center">
            <Eyebrow>{custom.hero.eyebrow}</Eyebrow>
            <Headline level={1}>{custom.hero.headline}</Headline>
            <Lead className="mx-auto">{custom.hero.lead}</Lead>
          </Reveal>
        </Container>
      </Slide>

      <Slide tone="grey">
        <Container className="grid gap-14">
          <Reveal><SectionHead eyebrow={custom.build.eyebrow} headline={custom.build.headline} /></Reveal>
          <Items items={custom.build.items} columns="lg:grid-cols-3" />
        </Container>
      </Slide>

      <Slide tone="light">
        <Container className="grid gap-14">
          <Reveal><SectionHead eyebrow={custom.how.eyebrow} headline={custom.how.headline} /></Reveal>
          <Items items={custom.how.items} columns="lg:grid-cols-5" numbered />
        </Container>
      </Slide>

      <Slide tone="dark">
        <Container className="grid gap-14">
          <Reveal><SectionHead eyebrow={custom.yours.eyebrow} headline={custom.yours.headline} /></Reveal>
          <Items items={custom.yours.items} columns="lg:grid-cols-3" />
        </Container>
      </Slide>

      <Slide tone="light">
        <Container>
          <Reveal>
            <SectionHead center eyebrow={custom.pay.eyebrow} headline={custom.pay.headline} lead={custom.pay.lead} />
          </Reveal>
        </Container>
      </Slide>

      <Closing headline={custom.closing.headline} body={custom.closing.body} tone="grey" />
    </main>
  );
}
