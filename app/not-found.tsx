import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Headline } from "@/components/ui/Heading";
import { Lead } from "@/components/ui/Lead";
import { Slide } from "@/components/ui/Slide";
import { site } from "@/content/site";

export default function NotFound() {
  return (
    <main>
      <Slide tone="grey" className="!pt-[clamp(3rem,7vw,6rem)]">
        <Container className="grid justify-items-start gap-8">
          <Headline level={1}>{site.notFound.headline}</Headline>
          <Lead>{site.notFound.body}</Lead>
          <Button variant="primary" href="/">{site.notFound.home}</Button>
        </Container>
      </Slide>
    </main>
  );
}
