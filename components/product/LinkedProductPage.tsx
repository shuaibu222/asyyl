import { productPage, type LinkedProduct } from "@/content/products";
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
 * Products that are coming soon keep their status on the short page.
 */
export function LinkedProductPage({ product }: { product: LinkedProduct }) {
  const { website } = product;
  return (
    <main data-product={product.id}>
      <Slide tone="accent" className="!pt-[clamp(3rem,7vw,6rem)]">
        <Container className="grid gap-8">
          <Reveal duration={0.9} immediate className="grid gap-8">
            {product.status === "soon" ? <p className="justify-self-start border-[3px] border-[var(--line)] px-4 py-2 font-semibold">{productPage.soon}</p> : null}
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
            className="go btn-primary min-h-16 !gap-2 !px-3 !py-5 font-display text-[clamp(1.125rem,6vw,2.25rem)] leading-none font-bold sm:min-h-24 sm:!gap-6 sm:!px-[clamp(20px,4vw,48px)] sm:!py-8 sm:text-[clamp(2rem,7vw,5rem)] [&>svg]:size-6 sm:[&>svg]:size-12"
          >
            <span className="whitespace-nowrap">{website.label}</span>
            <Arrow size={48} />
          </a>
        </Container>
      </Slide>
    </main>
  );
}
