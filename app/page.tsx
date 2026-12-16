import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Headline } from "@/components/ui/Heading";
import { Lead } from "@/components/ui/Lead";
import { Slide } from "@/components/ui/Slide";
import { home } from "@/content/home";
import { site } from "@/content/site";

export default function HomePage() {
  return (
    <main>
      <Slide tone="light">
        <Container className="grid justify-items-center gap-7 text-center">
          <Eyebrow>{home.hero.eyebrow}</Eyebrow>
          <Headline level={1} className="max-w-4xl">{home.hero.headline}</Headline>
          <Lead>{home.hero.lead}</Lead>
          <Button variant="primary" href={site.cta.primary.href}>{site.cta.primary.label}</Button>
        </Container>
      </Slide>
    </main>
  );
}
