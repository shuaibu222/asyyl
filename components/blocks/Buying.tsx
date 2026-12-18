import { buying } from "@/content/buying";
import { Reveal } from "@/components/ui/Reveal";
import { Rows } from "@/components/ui/Rows";
import { Section } from "@/components/ui/Section";

/** "How buying works": we install and train, then one licence, yearly or lifetime. Shop, Restaurant and School only. */
export function Buying({ tone = "light" }: { tone?: "light" | "grey" }) {
  return (
    <Section tone={tone} headline={buying.headline} lead={buying.lead}>
      <Reveal className="grid gap-8">
        <Rows items={buying.steps} numbered />
        <p className="font-semibold">{buying.note}</p>
      </Reveal>
    </Section>
  );
}
