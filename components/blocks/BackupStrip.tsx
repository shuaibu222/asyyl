import { productPage } from "@/content/products";
import { Reveal } from "@/components/ui/Reveal";
import { Rows } from "@/components/ui/Rows";
import { Section } from "@/components/ui/Section";

/** The one dark band on a Shop, Restaurant or School page: offline, and how the backup works. */
export function BackupStrip() {
  const strip = productPage.backup;
  return (
    <Section tone="dark" headline={strip.headline} lead={strip.lead}>
      <Reveal><Rows items={strip.items} /></Reveal>
    </Section>
  );
}
