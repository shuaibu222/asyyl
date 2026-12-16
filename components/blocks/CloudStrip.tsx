import { cloud } from "@/content/cloud";
import { Container } from "@/components/ui/Container";
import { Headline } from "@/components/ui/Heading";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHead } from "@/components/ui/SectionHead";
import { Slide } from "@/components/ui/Slide";

/** The one dark band on a product page: what Asyyl Cloud gives every app. */
export function CloudStrip() {
  const strip = cloud.strip;
  return (
    <Slide tone="dark">
      <Container className="grid gap-14">
        <Reveal>
          <SectionHead eyebrow={strip.eyebrow} headline={strip.headline} />
        </Reveal>
        <Reveal stagger={0.06} className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {strip.items.map((item) => (
            <div key={item.title} className="grid content-start gap-3 border-t border-[var(--line)] pt-6">
              <Headline level={3}>{item.title}</Headline>
              <p className="text-[var(--ink-2)]">{item.body}</p>
            </div>
          ))}
        </Reveal>
        <a href={strip.link.href} className="flex min-h-11 w-fit items-center text-body font-semibold underline">
          {strip.link.label}
        </a>
      </Container>
    </Slide>
  );
}
