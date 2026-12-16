import type { Metadata } from "next";
import { Closing } from "@/components/blocks/Closing";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Headline } from "@/components/ui/Heading";
import { Lead } from "@/components/ui/Lead";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHead } from "@/components/ui/SectionHead";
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
      <Slide tone="light" className="!pt-16 md:!pt-24">
        <Container>
          <Reveal duration={0.9} immediate className="mx-auto grid max-w-4xl justify-items-center gap-6 text-center">
            <Eyebrow>{about.hero.eyebrow}</Eyebrow>
            <Headline level={1}>{about.hero.headline}</Headline>
            <Lead className="mx-auto">{about.hero.lead}</Lead>
          </Reveal>
        </Container>
      </Slide>

      <Slide tone="grey">
        <Container className="grid gap-14">
          <Reveal><SectionHead eyebrow={about.beliefs.eyebrow} headline={about.beliefs.headline} /></Reveal>
          <Reveal stagger={0.06} className="grid gap-10 md:grid-cols-3">
            {about.beliefs.items.map((item) => (
              <div key={item.title} className="grid content-start gap-3 border-t border-[var(--line)] pt-6">
                <Headline level={3}>{item.title}</Headline>
                <p className="text-[var(--ink-2)]">{item.body}</p>
              </div>
            ))}
          </Reveal>
        </Container>
      </Slide>

      <Slide tone="light">
        <Container className="grid items-center gap-12 md:grid-cols-12 md:gap-16">
          <Reveal className="md:col-span-5">
            <picture>
              <source type="image/avif" srcSet="/people/shuaibu.avif" />
              <img
                src={site.founder.photo}
                alt={about.founder.photoAlt}
                width={640}
                height={640}
                loading="lazy"
                decoding="async"
                className="aspect-square w-full max-w-md rounded-[var(--radius-shot)] object-cover"
              />
            </picture>
          </Reveal>
          <Reveal delay={0.06} className="grid gap-6 md:col-span-7">
            <Eyebrow>{about.founder.eyebrow}</Eyebrow>
            <blockquote className="font-display text-h2 font-semibold">{about.founder.quote}</blockquote>
            <p className="text-[var(--ink-2)]">
              <span className="font-semibold text-[var(--ink)]">{site.founder.name}</span>
              {", "}
              {site.founder.role}
            </p>
          </Reveal>
        </Container>
      </Slide>

      <Closing headline={about.closing.headline} body={about.closing.body} tone="grey" />
    </main>
  );
}
