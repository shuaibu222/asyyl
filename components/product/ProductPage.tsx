import { productPage, type FullProduct } from "@/content/products";
import { Buying } from "@/components/blocks/Buying";
import { BackupStrip } from "@/components/blocks/BackupStrip";
import { Closing } from "@/components/blocks/Closing";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Frame } from "@/components/ui/Frame";
import { Headline } from "@/components/ui/Heading";
import { Lead } from "@/components/ui/Lead";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { shotSizes } from "@/components/ui/Shot";
import { Slide } from "@/components/ui/Slide";

/**
 * The full page for a product with no website of its own yet. Order: hero on the product
 * colour, moments, what is inside, backup (dark), how buying works, questions, closing.
 * A "soon" product skips moments and questions.
 */
export function ProductPage({ product }: { product: FullProduct }) {
  const ready = product.status === "ready";
  const moments = ready ? product.moments : [];
  const faq = ready ? product.faq : [];
  const heroShot = product.hero.shot;

  return (
    <>
      {heroShot ? (
        <link
          rel="preload"
          as="image"
          href={`${heroShot.base}-800.avif`}
          type="image/avif"
          fetchPriority="high"
          imageSrcSet={`${heroShot.base}-800.avif 800w, ${heroShot.base}-1440.avif 1440w`}
          imageSizes={shotSizes(heroShot)}
        />
      ) : null}
      <main data-product={product.id}>
        <Slide tone="accent" className="!pt-[clamp(3rem,7vw,6rem)]">
          <Container className="grid gap-8">
            <Reveal duration={0.9} immediate className="grid justify-items-start gap-8">
              {!ready ? <p className="border-[3px] border-[var(--line)] px-4 py-2 font-semibold">{productPage.soon}</p> : null}
              <Headline level={1}>{product.name}</Headline>
              <Lead>{product.hero.headline}</Lead>
              <p className="max-w-[40em]">{product.hero.lead}</p>
              <Button variant="primary" href={product.cta.whatsapp}>{product.cta.label}</Button>
            </Reveal>
          </Container>
        </Slide>
        <Slide tone="light" className="!pb-0">
          <Container>
            <Reveal delay={0.1} immediate className="flex justify-center">
              <Frame shot={heroShot} label={product.name} note={ready ? productPage.screenComing : productPage.soon} eager />
            </Reveal>
          </Container>
        </Slide>

        {moments.map((moment, index) => (
          <Slide key={moment.title} tone="light">
            <Container className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
              <Reveal className={`grid gap-6 lg:col-span-5 ${index % 2 === 0 ? "" : "lg:order-2"}`}>
                <Headline level={2}>{moment.title}</Headline>
                <Lead>{moment.body}</Lead>
              </Reveal>
              <Reveal delay={0.06} className={`flex justify-center lg:col-span-7 ${index % 2 === 0 ? "" : "lg:order-1"}`}>
                <Frame shot={moment.shot} label={product.name} note={productPage.screenComing} />
              </Reveal>
            </Container>
          </Slide>
        ))}

        <Section tone="grey" headline={ready ? productPage.modules.ready : productPage.modules.soon}>
          <Reveal stagger={0.06} className={`grid gap-x-10 sm:grid-cols-2 ${product.modules.length === 3 ? "lg:grid-cols-3" : "lg:grid-cols-4"}`}>
            {product.modules.map((module) => (
              <div key={module.title} className="grid content-start gap-4 border-t-[3px] border-[var(--line)] pt-6 pb-10">
                <Headline level={3}>{module.title}</Headline>
                <ul className="grid gap-2">
                  {module.items.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </div>
            ))}
          </Reveal>
        </Section>

        <BackupStrip />

        <Buying />

        {faq.length > 0 ? (
          <Section tone="grey" headline={productPage.faq}>
            <Reveal className="rows">
              {faq.map((item) => (
                <details key={item.q} className="group">
                  <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-6 py-7 font-display text-h3 font-bold marker:hidden [&::-webkit-details-marker]:hidden">
                    {item.q}
                    <span aria-hidden="true" className="text-h2 leading-none transition-transform duration-[var(--duration-quick)] group-open:rotate-45">+</span>
                  </summary>
                  <p className="max-w-[40em] pb-8">{item.a}</p>
                </details>
              ))}
            </Reveal>
          </Section>
        ) : null}

        <Closing tone="accent" headline={product.cta.headline} body={product.cta.body} href={product.cta.whatsapp} label={product.cta.label} />
      </main>
    </>
  );
}
