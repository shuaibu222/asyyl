import { productList, productPage } from "@/content/products";
import { Arrow } from "@/components/ui/Arrow";
import { Reveal } from "@/components/ui/Reveal";

/** The family of apps: one square tile per product. Its accent shows only on its own tile. */
export function ProductTiles() {
  return (
    <Reveal stagger={0.06} className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {productList.map((product) => (
        <a
          key={product.id}
          href={`/${product.id}/`}
          data-product={product.id}
          className="go group h-full min-h-64 flex-col !items-stretch border-[3px] border-[var(--line)] bg-[var(--bg)] !p-7"
        >
          <span className="flex items-center justify-between gap-3">
            <span className="mark" style={{ maskImage: `url('/brand/products/${product.id}.svg')` }} aria-hidden="true" />
            {product.status === "soon" ? <span className="text-small font-semibold">{productPage.soon}</span> : null}
          </span>
          <span className="grid gap-3">
            <span className="font-display text-h3 font-bold">{product.name}</span>
            <span className="text-small">{product.for}</span>
          </span>
          <Arrow size={32} />
        </a>
      ))}
    </Reveal>
  );
}
