import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LinkedProductPage } from "@/components/product/LinkedProductPage";
import { ProductPage } from "@/components/product/ProductPage";
import { products, productList, type ProductId } from "@/content/products";
import { site } from "@/content/site";

// One route builds every product page (/energy, /shop, ...) from content/products.ts.
// Fixed pages like /custom or /about win over this route.
export const dynamicParams = false;

export function generateStaticParams() {
  return productList.map((product) => ({ product: product.id }));
}

type Params = { params: Promise<{ product: string }> };

function find(id: string) {
  return id in products ? products[id as ProductId] : undefined;
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const product = find((await params).product);
  if (!product) return {};
  const lead = product.kind === "linked" ? product.website.lead : product.hero.lead;
  return {
    title: product.name,
    description: `${product.for} ${lead}`,
    alternates: { canonical: `/${product.id}/` },
  };
}

export default async function Page({ params }: Params) {
  const product = find((await params).product);
  if (!product) notFound();

  const linked = product.kind === "linked";
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: product.name,
    description: linked ? product.website.lead : product.hero.lead,
    url: linked ? product.website.url : `${site.url}/${product.id}/`,
    ...(product.id === "energy" ? {} : { operatingSystem: "Windows" }),
    applicationCategory: "BusinessApplication",
    publisher: { "@type": "Organization", name: site.legalName, url: site.url },
  };

  return (
    <>
      {linked ? <LinkedProductPage product={product} /> : <ProductPage product={product} />}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
    </>
  );
}
