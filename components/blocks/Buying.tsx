import { buying } from "@/content/buying";
import { Container } from "@/components/ui/Container";
import { Headline } from "@/components/ui/Heading";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHead } from "@/components/ui/SectionHead";
import { Slide } from "@/components/ui/Slide";

type BuyingProps = {
  tone?: "light" | "grey";
};

/** "How buying works": we install and train, then one licence, yearly or lifetime. Same on every page that shows it. */
export function Buying({ tone = "light" }: BuyingProps) {
  return (
    <Slide tone={tone}>
      <Container className="grid gap-14">
        <Reveal>
          <SectionHead eyebrow={buying.eyebrow} headline={buying.headline} />
        </Reveal>
        <Reveal stagger={0.06} className="grid gap-10 md:grid-cols-3">
          {buying.steps.map((step, index) => (
            <div key={step.title} className="grid content-start gap-3 border-t border-[var(--line)] pt-6">
              <span className="font-display text-h3 font-semibold text-[var(--ink-2)]">{index + 1}</span>
              <Headline level={3}>{step.title}</Headline>
              <p className="text-[var(--ink-2)]">{step.body}</p>
            </div>
          ))}
        </Reveal>
        <Reveal>
          <p className="text-[var(--ink-2)]">{buying.note}</p>
        </Reveal>
      </Container>
    </Slide>
  );
}
