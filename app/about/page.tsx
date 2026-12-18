import type { Metadata } from "next";
import { Closing } from "@/components/blocks/Closing";
import { Container } from "@/components/ui/Container";
import { Headline } from "@/components/ui/Heading";
import { Lead } from "@/components/ui/Lead";
import { Reveal } from "@/components/ui/Reveal";
import { Rows } from "@/components/ui/Rows";
import { Section } from "@/components/ui/Section";
import { Slide } from "@/components/ui/Slide";
import { about } from "@/content/about";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: about.meta.title,
  description: about.meta.description,
  alternates: { canonical: "/about/" },
};

export default function AboutPage() {
  return (
    <main>
      <Slide tone="grey" className="!pt-[clamp(3rem,7vw,6rem)]">
        <Container>
          <Reveal duration={0.9} immediate className="grid gap-8">
            <Headline level={1}>{about.hero.headline}</Headline>
            <Lead>{about.hero.tagline}</Lead>
            <p className="max-w-[40em]">{about.hero.lead}</p>
          </Reveal>
        </Container>
      </Slide>

      <Section tone="light" headline={about.beliefs.headline}>
        <Reveal><Rows items={about.beliefs.items} /></Reveal>
      </Section>

      <Section tone="dark" headline={about.founder.headline}>
        <Reveal className="grid items-center gap-12 md:grid-cols-12 md:gap-16">
          <picture className="md:col-span-5">
            <source type="image/avif" srcSet="/people/shuaibu.avif" />
            <img
              src={site.founder.photo}
              alt={about.founder.photoAlt}
              width={640}
              height={640}
              loading="lazy"
              decoding="async"
              className="aspect-square w-full max-w-md border-[3px] border-[var(--line)] object-cover"
            />
          </picture>
          <div className="grid gap-6 md:col-span-7">
            <blockquote className="font-display text-h3 font-bold md:text-[2.75rem] md:leading-[1.05]">{about.founder.quote}</blockquote>
            <p><span className="font-bold">{site.founder.name}</span>, {site.founder.role}</p>
          </div>
        </Reveal>
      </Section>

      <Closing headline={about.closing.headline} body={about.closing.body} tone="grey" />
    </main>
  );
}
