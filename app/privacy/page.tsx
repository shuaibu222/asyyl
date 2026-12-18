import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Headline } from "@/components/ui/Heading";
import { Slide } from "@/components/ui/Slide";
import { contact } from "@/content/contact";
import { privacy } from "@/content/privacy";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: privacy.meta.title,
  description: privacy.meta.description,
  alternates: { canonical: "/privacy/" },
};

export default function PrivacyPage() {
  return (
    <main>
      <Slide tone="grey" className="!pt-[clamp(3rem,7vw,6rem)]">
        <Container className="grid gap-8">
          <Headline level={1}>{privacy.headline}</Headline>
          <p className="font-semibold">{privacy.updated}</p>
          <p className="max-w-[34em] text-lead font-semibold">{privacy.lead}</p>
        </Container>
      </Slide>
      <Slide tone="light">
        <Container>
          <div className="rows">
            {privacy.sections.map((section) => (
              <section key={section.title} className="grid gap-4 py-8 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-12">
                <Headline level={2} className="!text-h3">{section.title}</Headline>
                <div className="grid gap-3">
                  {section.body.map((line) => <p key={line}>{line}</p>)}
                </div>
              </section>
            ))}
            <section className="grid gap-4 py-8 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-12">
              <Headline level={2} className="!text-h3">{privacy.contactHeading}</Headline>
              <p>
                {site.legalName}, {contact.place}.{" "}
                <a className="underline" href={`mailto:${site.contact.email}`}>{site.contact.email}</a>
                {" · "}
                <a className="underline" href={`tel:${site.contact.phone}`}>{site.contact.phoneDisplay}</a>
              </p>
            </section>
          </div>
        </Container>
      </Slide>
    </main>
  );
}
