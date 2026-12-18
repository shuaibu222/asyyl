import { site } from "@/content/site";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Headline } from "@/components/ui/Heading";
import { Lead } from "@/components/ui/Lead";
import { Reveal } from "@/components/ui/Reveal";
import { Slide } from "@/components/ui/Slide";

type ClosingProps = {
  headline: string;
  body: string;
  tone?: "light" | "grey" | "accent";
  /** Where the button goes. WhatsApp by default. */
  href?: string;
  label?: string;
};

/** The last band of a page: a short title, one short line, one big button. */
export function Closing({ headline, body, tone = "grey", href = site.cta.primary.href, label = site.cta.primary.label }: ClosingProps) {
  return (
    <Slide tone={tone}>
      <Container>
        <Reveal className="grid justify-items-start gap-8">
          <Headline level={2}>{headline}</Headline>
          <Lead>{body}</Lead>
          <Button variant="primary" size="big" href={href}>{label}</Button>
        </Reveal>
      </Container>
    </Slide>
  );
}
