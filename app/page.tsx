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
import { productList } from "@/content/products";
import { site } from "@/content/site";

// The hero shows the ready apps side by side, the middle one in front.
const heroProducts = productList.filter((product) => product.status === "ready").slice(0, 3);

export default function HomePage() {
  return (
    <main>
      <Slide tone="light" className="overflow-hidden !pt-16 md:!pt-24">
        <Container className="grid gap-16 md:gap-20">
          <Reveal duration={0.9} immediate className="mx-auto grid max-w-4xl justify-items-center gap-6 text-center">
            <Eyebrow>{home.hero.eyebrow}</Eyebrow>
            <Headline level={1}>{home.hero.headline}</Headline>
            <Lead className="mx-auto">{home.hero.lead}</Lead>
            <div className="flex flex-wrap justify-center gap-3">
              <Button variant="primary" href={site.cta.primary.href}>{site.cta.primary.label}</Button>
              <Button variant="secondary" href={home.hero.secondary.href}>{home.hero.secondary.label}</Button>
            </div>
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

      <Slide tone="grey">
        <Container className="grid gap-14">
          <Reveal><SectionHead eyebrow={home.family.eyebrow} headline={home.family.headline} /></Reveal>
          <ProductTiles />
        </Container>
      </Slide>

      <Slide tone="dark">
        <Container className="grid gap-14">
          <Reveal><SectionHead eyebrow={home.cloud.eyebrow} headline={home.cloud.headline} /></Reveal>
          <Reveal stagger={0.06} className="grid gap-10 md:grid-cols-3">
            {home.cloud.items.map((item) => (
              <div key={item.title} className="grid content-start gap-3 border-t border-[var(--line)] pt-6">
                <Headline level={3}>{item.title}</Headline>
                <p className="text-[var(--ink-2)]">{item.body}</p>
              </div>
            ))}
          </Reveal>
          <a href={home.cloud.link.href} className="flex min-h-11 w-fit items-center font-semibold underline">
            {home.cloud.link.label}
          </a>
        </Container>
      </Slide>

      <Slide tone="light">
        <Container className="grid gap-14">
          <Reveal><SectionHead eyebrow={home.getting.eyebrow} headline={home.getting.headline} /></Reveal>
          <Reveal stagger={0.06} className="grid gap-10 md:grid-cols-3">
            {home.getting.steps.map((step, index) => (
              <div key={step.title} className="grid content-start gap-3 border-t border-[var(--line)] pt-6">
                <span className="font-display text-h3 font-semibold text-[var(--ink-2)]">{index + 1}</span>
                <Headline level={3}>{step.title}</Headline>
                <p className="text-[var(--ink-2)]">{step.body}</p>
              </div>
            ))}
          </Reveal>
        </Container>
      </Slide>

      <Closing headline={home.closing.headline} body={home.closing.body} tone="grey" />
    </main>
  );
}
