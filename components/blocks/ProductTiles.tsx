import { productList, productPage } from "@/content/products";
import { Reveal } from "@/components/ui/Reveal";

/** The family of apps: one tile per product, each with its own accent dot. */
export function ProductTiles() {
  return (
    <Reveal stagger={0.06} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {productList.map((product) => (
        <a
          key={product.id}
          href={`/${product.id}/`}
          data-product={product.id}
          className="group grid h-full min-h-48 content-between gap-10 rounded-[var(--radius-shot)] border border-[var(--line)] bg-[var(--bg)] p-7 transition-colors duration-[var(--duration-quick)] ease-[var(--ease-brand)] hover:border-[var(--ink)]"
        >
          <span className="flex items-center justify-between gap-3">
            <span className="dot" aria-hidden="true" />
            {product.status === "soon" ? (
              <span className="text-small font-semibold text-[var(--ink-2)]">{productPage.soon}</span>
            ) : null}
          </span>
          <span className="grid gap-2">
            <span className="font-display text-h3 font-semibold">{product.name}</span>
            <span className="text-small text-[var(--ink-2)]">{product.for}</span>
          </span>
        </a>
      ))}
    </Reveal>
  );
}
