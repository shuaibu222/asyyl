import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Headline } from "@/components/ui/Heading";
import { Lead } from "@/components/ui/Lead";
import { Slide } from "@/components/ui/Slide";
import { site } from "@/content/site";

export default function NotFound() {
  return (
    <main>
      <Slide tone="light">
        <Container className="grid justify-items-center gap-6 text-center">
          <Headline level={1}>{site.notFound.headline}</Headline>
          <Lead className="mx-auto">{site.notFound.body}</Lead>
          <Button variant="primary" href="/">{site.notFound.home}</Button>
        </Container>
      </Slide>
    </main>
  );
}
