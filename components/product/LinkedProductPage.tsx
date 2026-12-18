import type { LinkedProduct } from "@/content/products";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Headline } from "@/components/ui/Heading";
import { Lead } from "@/components/ui/Lead";
import { Slide } from "@/components/ui/Slide";

/**
 * The short page for a product that has its own website: name, one sentence, one row for each
 * part, and a big button to the website. Prices and questions live on that website, not here.
 */
export function LinkedProductPage({ product }: { product: LinkedProduct }) {
  const { website } = product;
  return (
    <main data-product={product.id}>
      <Slide tone="light">
        <Container className="grid gap-12">
          <div className="grid gap-6">
            <Headline level={1}>{product.name}</Headline>
            <Lead>{website.lead}</Lead>
          </div>
          <ul className="grid border-b border-[var(--line)]">
            {website.rows.map((row) => (
              <li key={row.title} className="grid gap-2 border-t border-[var(--line)] py-6 md:grid-cols-3 md:gap-12">
                <Headline level={3}>{row.title}</Headline>
                <p className="md:col-span-2">{row.body}</p>
              </li>
            ))}
          </ul>
          <Button variant="primary" href={website.url}>{website.label}</Button>
        </Container>
      </Slide>
    </main>
  );
}
