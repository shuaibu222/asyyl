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
      <Slide tone="light" className="!pt-16 md:!pt-24">
        <Container className="grid gap-16 md:grid-cols-12 md:gap-10">
          <Reveal duration={0.9} immediate className="grid content-start gap-6 md:col-span-7">
            <Headline level={1}>{contact.headline}</Headline>
            <Lead>{contact.lead}</Lead>
            <div>
              <Button variant="primary" href={site.cta.primary.href}>{contact.whatsappLabel}</Button>
            </div>
          </Reveal>
          <Reveal delay={0.2} immediate className="grid content-start gap-10 md:col-span-5">
            <div className="grid gap-1">
              <a className="grid min-h-11 gap-1 py-2" href={`tel:${site.contact.phone}`}>
                <span className="text-small text-[var(--ink-2)]">{contact.callLabel}</span>
                <span className="text-lead font-semibold">{site.contact.phoneDisplay}</span>
              </a>
              <a className="grid min-h-11 gap-1 py-2" href={`mailto:${site.contact.email}`}>
                <span className="text-small text-[var(--ink-2)]">{contact.emailLabel}</span>
                <span className="text-lead font-semibold">{site.contact.email}</span>
              </a>
              <p className="py-2 text-[var(--ink-2)]">{contact.place}</p>
            </div>
            <div className="grid gap-4 border-t border-[var(--line)] pt-8">
              <p className="font-semibold">{contact.tell.heading}</p>
              <ol className="grid gap-2 text-[var(--ink-2)]">
                {contact.tell.items.map((item, index) => (
                  <li key={item} className="flex gap-3">
                    <span className="font-semibold text-[var(--ink)]">{index + 1}</span>
                    {item}
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>
        </Container>
      </Slide>
    </main>
  );
}
