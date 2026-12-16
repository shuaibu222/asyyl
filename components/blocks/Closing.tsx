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
  tone?: "light" | "grey";
};

/** The last section of a page: one line, one short line, the WhatsApp button. */
export function Closing({ headline, body, tone = "light" }: ClosingProps) {
  return (
    <Slide tone={tone}>
      <Container>
        <Reveal className="mx-auto grid max-w-3xl justify-items-center gap-6 text-center">
          <Headline level={2}>{headline}</Headline>
          <Lead>{body}</Lead>
          <Button variant="primary" href={site.cta.primary.href}>{site.cta.primary.label}</Button>
        </Reveal>
      </Container>
    </Slide>
  );
}
