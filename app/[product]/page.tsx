import type { Metadata } from "next";
import { notFound } from "next/navigation";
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
  return {
    title: product.name,
    description: `${product.for} ${product.hero.lead}`,
    alternates: { canonical: `/${product.id}/` },
  };
}

export default async function Page({ params }: Params) {
  const product = find((await params).product);
  if (!product) notFound();

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: product.name,
    description: product.hero.lead,
    url: `${site.url}/${product.id}/`,
    operatingSystem: "Windows",
    applicationCategory: "BusinessApplication",
    publisher: { "@type": "Organization", name: site.legalName, url: site.url },
  };

  return (
    <>
      <ProductPage product={product} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
    </>
  );
}
