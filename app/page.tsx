import { Closing } from "@/components/blocks/Closing";
import { ProductTiles } from "@/components/blocks/ProductTiles";
import { Arrow } from "@/components/ui/Arrow";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Headline } from "@/components/ui/Heading";
import { Lead } from "@/components/ui/Lead";
import { Reveal } from "@/components/ui/Reveal";
import { Rows } from "@/components/ui/Rows";
import { Section } from "@/components/ui/Section";
import { Slide } from "@/components/ui/Slide";
import { home } from "@/content/home";
import { site } from "@/content/site";

export default function HomePage() {
  return (
    <main>
      <Slide tone="grey" className="!pt-[clamp(3rem,7vw,6rem)]">
        <Container className="grid gap-14">
          <Reveal duration={0.9} immediate className="grid justify-items-start gap-8">
            <Headline level={1}>{home.hero.headline}</Headline>
            <Lead>{home.hero.lead}</Lead>
            <Button variant="primary" href={site.cta.primary.href}>{site.cta.primary.label}</Button>
          </Reveal>
          <Reveal delay={0.1} immediate className="rows">
            {home.doors.map((door) => (
              <a key={door.title} href={door.href} className="go">
                <span className="grid flex-1 gap-2 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-12">
                  <Headline level={3}>{door.title}</Headline>
                  <span className="grid gap-1">
                    <span className="font-bold">{door.note}</span>
                    <span>{door.body}</span>
                  </span>
                </span>
                <Arrow />
              </a>
            ))}
          </Reveal>
        </Container>
      </Slide>

      <Section tone="light" id={home.family.id} headline={home.family.headline} lead={home.family.lead}>
        <ProductTiles />
      </Section>

      <Section tone="dark" headline={home.work.headline} lead={home.work.lead}>
        <Reveal className="grid gap-8">
          <Rows items={home.work.steps} numbered />
          <p className="font-semibold">{home.work.backup}</p>
        </Reveal>
      </Section>

      <Closing headline={home.closing.headline} body={home.closing.body} tone="grey" />
    </main>
  );
}
