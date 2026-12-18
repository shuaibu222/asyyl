import type { LinkedProduct } from "@/content/products";
import { Arrow } from "@/components/ui/Arrow";
import { Container } from "@/components/ui/Container";
import { Headline } from "@/components/ui/Heading";
import { Lead } from "@/components/ui/Lead";
import { Reveal } from "@/components/ui/Reveal";
import { Rows } from "@/components/ui/Rows";
import { Slide } from "@/components/ui/Slide";

/**
 * The short page for a product that has its own website: name, one sentence, one row for each
 * part, and a big button to the website. Prices and questions live on that website, not here.
 * Shop, Restaurant and School use it too once their own websites exist (kind "linked").
 */
export function LinkedProductPage({ product }: { product: LinkedProduct }) {
  const { website } = product;
  return (
    <main data-product={product.id}>
      <Slide tone="accent" className="!pt-[clamp(3rem,7vw,6rem)]">
        <Container className="grid gap-8">
          <Reveal duration={0.9} immediate className="grid gap-8">
            <Headline level={1}>{product.name}</Headline>
            <Lead>{website.lead}</Lead>
          </Reveal>
        </Container>
      </Slide>
      <Slide tone="light">
        <Container className="grid grid-cols-[minmax(0,1fr)] gap-14">
          <Reveal><Rows items={website.rows} /></Reveal>
          <a
            href={website.url}
            className="go btn-primary min-h-24 !px-[clamp(20px,4vw,48px)] font-display text-[clamp(2rem,7vw,5rem)] leading-none font-bold"
          >
            {website.label}
            <Arrow size={48} />
          </a>
        </Container>
      </Slide>
    </main>
  );
}
