import { productPage, type FullProduct } from "@/content/products";
import { Buying } from "@/components/blocks/Buying";
import { BackupStrip } from "@/components/blocks/BackupStrip";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Frame } from "@/components/ui/Frame";
import { Headline } from "@/components/ui/Heading";
import { Lead } from "@/components/ui/Lead";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHead } from "@/components/ui/SectionHead";
import { shotSizes } from "@/components/ui/Shot";
import { Slide } from "@/components/ui/Slide";

type ProductPageProps = {
  product: FullProduct;
};

/**
 * The full page for a product with no website of its own yet. Order: hero, moments, what is inside, backup (the one
 * dark band), how buying works, questions, closing. A "soon" product skips moments and questions.
 */
export function ProductPage({ product }: ProductPageProps) {
  const ready = product.status === "ready";
  const moments = ready ? product.moments : [];
  const faq = ready ? product.faq : [];
  const momentTone = (index: number) => (index % 2 === 0 ? "grey" : "light");
  const modulesTone = moments.length % 2 === 0 ? "grey" : "light";
  const ctaTone = faq.length > 0 ? "light" : "grey";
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
        <Slide tone="light" className="overflow-hidden !pt-16 md:!pt-24">
          <Container className="grid gap-14 text-center md:gap-20">
            <Reveal duration={0.9} immediate className="mx-auto grid max-w-4xl justify-items-center gap-6">
              <p className="flex items-center gap-3 font-display text-h3 font-semibold text-accent">
                <span className="dot" aria-hidden="true" />
                {product.name}
                {!ready ? (
                  <span className="rounded-[var(--radius-pill)] border border-[var(--line)] px-3 py-1 font-text text-small font-semibold text-[var(--ink-2)]">
                    {productPage.soon}
                  </span>
                ) : null}
              </p>
              <Headline level={1}>{product.hero.headline}</Headline>
              <Lead className="mx-auto">{product.hero.lead}</Lead>
              <Button variant="primary" href={product.cta.whatsapp}>{product.cta.label}</Button>
            </Reveal>
            <Reveal delay={0.2} immediate className="flex justify-center">
              <Frame
                shot={heroShot}
                label={product.name}
                note={ready ? productPage.screenComing : productPage.soon}
                eager
              />
            </Reveal>
          </Container>
        </Slide>

        {moments.map((moment, index) => (
          <Slide key={moment.title} tone={momentTone(index)}>
            <Container className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
              <Reveal className={`grid gap-5 lg:col-span-5 ${index % 2 === 0 ? "" : "lg:order-2"}`}>
                <Headline level={2}>{moment.title}</Headline>
                <Lead>{moment.body}</Lead>
              </Reveal>
              <Reveal delay={0.06} className={`flex justify-center lg:col-span-7 ${index % 2 === 0 ? "" : "lg:order-1"}`}>
                <Frame shot={moment.shot} label={product.name} note={productPage.screenComing} />
              </Reveal>
            </Container>
          </Slide>
        ))}

        <Slide tone={modulesTone}>
          <Container className="grid gap-14">
            <Reveal>
              <SectionHead headline={ready ? productPage.modules.ready : productPage.modules.soon} />
            </Reveal>
            <Reveal stagger={0.06} className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
              {product.modules.map((module) => (
                <div key={module.title} className="grid content-start gap-4 border-t border-[var(--line)] pt-6">
                  <Headline level={3}>{module.title}</Headline>
                  <ul className="grid gap-2 text-[var(--ink-2)]">
                    {module.items.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                </div>
              ))}
            </Reveal>
          </Container>
        </Slide>

        <BackupStrip />

        <Buying />

        {faq.length > 0 ? (
          <Slide tone="grey">
            <Container className="grid max-w-4xl gap-10">
              <Reveal>
                <SectionHead headline={productPage.faq} />
              </Reveal>
              <Reveal className="divide-y divide-[var(--line)] border-y border-[var(--line)]">
                {faq.map((item) => (
                  <details key={item.q} className="group py-5">
                    <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-6 font-display text-h3 font-semibold marker:hidden">
                      {item.q}
                      <span aria-hidden="true" className="text-[var(--ink-2)] transition-transform duration-[var(--duration-quick)] group-open:rotate-45">+</span>
                    </summary>
                    <p className="max-w-2xl pt-3 text-[var(--ink-2)]">{item.a}</p>
                  </details>
                ))}
              </Reveal>
            </Container>
          </Slide>
        ) : null}

        <Slide tone={ctaTone}>
          <Container>
            <Reveal className="mx-auto grid max-w-3xl justify-items-center gap-6 text-center">
              <Headline level={2}>{product.cta.headline}</Headline>
              <Lead>{product.cta.body}</Lead>
              <Button variant="primary" href={product.cta.whatsapp}>{product.cta.label}</Button>
            </Reveal>
          </Container>
        </Slide>
      </main>
    </>
  );
}
