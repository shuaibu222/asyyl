import { Closing } from "@/components/blocks/Closing";
import { ProductTiles } from "@/components/blocks/ProductTiles";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Frame } from "@/components/ui/Frame";
import { Headline } from "@/components/ui/Heading";
import { Lead } from "@/components/ui/Lead";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHead } from "@/components/ui/SectionHead";
import { Slide } from "@/components/ui/Slide";
import { home } from "@/content/home";
import { productList, type FullProduct } from "@/content/products";
import { site } from "@/content/site";

// The hero shows the ready apps side by side, the middle one in front.
const heroProducts = productList.filter((product): product is FullProduct => product.kind === "full" && product.status === "ready").slice(0, 3);

export default function HomePage() {
  return (
    <main>
      <Slide tone="light" className="overflow-hidden !pt-16 md:!pt-24">
        <Container className="grid gap-16 md:gap-20">
          <Reveal duration={0.9} immediate className="mx-auto grid max-w-4xl justify-items-center gap-6 text-center">
            <Eyebrow>{home.hero.eyebrow}</Eyebrow>
            <Headline level={1}>{home.hero.headline}</Headline>
            <Lead className="mx-auto">{home.hero.lead}</Lead>
            <Button variant="primary" href={site.cta.primary.href}>{site.cta.primary.label}</Button>
          </Reveal>
          <Reveal delay={0.1} immediate className="mx-auto grid w-full max-w-4xl gap-4 md:grid-cols-2">
            {home.doors.map((door) => (
              <a
                key={door.title}
                href={door.href}
                className="grid content-start gap-2 rounded-[var(--radius-shot)] border border-[var(--line)] bg-[var(--bg-2)] p-8 transition-colors hover:border-[var(--ink)]"
              >
                <Headline level={3}>{door.title}</Headline>
                <span className="font-semibold">{door.note}</span>
                <span className="text-[var(--ink-2)]">{door.body}</span>
                <span className="mt-4 font-semibold underline">{door.label}</span>
              </a>
            ))}
          </Reveal>
          <Reveal delay={0.2} immediate className="grid items-center md:grid-cols-[1fr_1.3fr_1fr]">
            {heroProducts.map((product, index) => (
              <div
                key={product.id}
                data-product={product.id}
                className={
                  index === 1
                    ? "relative z-10 md:-mx-10"
                    : "hidden opacity-80 md:block md:scale-90"
                }
              >
                <Frame shot={product.hero.shot} label={product.name} quiet={index !== 1} eager={index === 1} className="bg-[var(--bg)]" />
              </div>
            ))}
          </Reveal>
        </Container>
      </Slide>

      <Slide tone="grey" id={home.family.id}>
        <Container className="grid gap-14">
          <Reveal><SectionHead eyebrow={home.family.eyebrow} headline={home.family.headline} /></Reveal>
          <ProductTiles />
        </Container>
      </Slide>

      <Slide tone="dark">
        <Container className="grid gap-14">
          <Reveal><SectionHead eyebrow={home.work.eyebrow} headline={home.work.headline} /></Reveal>
          <Reveal stagger={0.06} className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {home.work.steps.map((step, index) => (
              <div key={step.title} className="grid content-start gap-3 border-t border-[var(--line)] pt-6">
                <span className="font-display text-h3 font-semibold text-[var(--ink-2)]">{index + 1}</span>
                <Headline level={3}>{step.title}</Headline>
                <p className="text-[var(--ink-2)]">{step.body}</p>
              </div>
            ))}
          </Reveal>
          <Reveal><p className="font-semibold">{home.work.backup}</p></Reveal>
        </Container>
      </Slide>

      <Closing headline={home.closing.headline} body={home.closing.body} tone="grey" />
    </main>
  );
}
