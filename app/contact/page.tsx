import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Headline } from "@/components/ui/Heading";
import { Lead } from "@/components/ui/Lead";
import { Reveal } from "@/components/ui/Reveal";
import { Slide } from "@/components/ui/Slide";
import { contact } from "@/content/contact";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: contact.title,
  description: contact.description,
  alternates: { canonical: "/contact/" },
};

export default function ContactPage() {
  return (
    <main>
      <Slide tone="grey" className="!pt-[clamp(3rem,7vw,6rem)]">
        <Container className="grid gap-14 md:grid-cols-12 md:gap-10">
          <Reveal duration={0.9} immediate className="grid content-start justify-items-start gap-8 md:col-span-7">
            <Headline level={1}>{contact.headline}</Headline>
            <Lead>{contact.lead}</Lead>
            <Button variant="primary" size="big" href={site.cta.primary.href}>{contact.whatsappLabel}</Button>
          </Reveal>
          <Reveal delay={0.2} immediate className="grid content-start gap-10 md:col-span-5">
            <div className="rows">
              <a className="grid gap-1 py-5 no-underline hover:underline" href={`tel:${site.contact.phone}`}>
                <span className="font-semibold">{contact.callLabel}</span>
                <span className="font-display text-h3 font-bold">{site.contact.phoneDisplay}</span>
              </a>
              <a className="grid gap-1 py-5 no-underline hover:underline" href={`mailto:${site.contact.email}`}>
                <span className="font-semibold">{contact.emailLabel}</span>
                <span className="font-display text-h3 font-bold break-all">{site.contact.email}</span>
              </a>
              <p className="py-5 font-semibold">{contact.place}</p>
            </div>
          </Reveal>
        </Container>
      </Slide>
      <Slide tone="light">
        <Container className="grid gap-12">
          <Headline level={2}>{contact.tell.heading}</Headline>
          <ol className="rows">
            {contact.tell.items.map((item, index) => (
              <li key={item} className="flex items-baseline gap-6 py-6 font-display text-h3 font-bold">
                <span>{index + 1}</span>
                {item}
              </li>
            ))}
          </ol>
        </Container>
      </Slide>
    </main>
  );
}
