import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Headline } from "@/components/ui/Heading";
import { Lead } from "@/components/ui/Lead";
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
      <Slide tone="light" className="!pt-16 md:!pt-24">
        <Container className="grid max-w-3xl gap-14">
          <div className="grid gap-5">
            <Headline level={1}>{privacy.headline}</Headline>
            <p className="text-small text-[var(--ink-2)]">{privacy.updated}</p>
            <Lead>{privacy.lead}</Lead>
          </div>
          {privacy.sections.map((section) => (
            <section key={section.title} className="grid gap-4 border-t border-[var(--line)] pt-8">
              <Headline level={3}>{section.title}</Headline>
              {section.body.map((line) => (
                <p key={line} className="text-[var(--ink-2)]">{line}</p>
              ))}
            </section>
          ))}
          <section className="grid gap-4 border-t border-[var(--line)] pt-8">
            <Headline level={3}>{privacy.contactHeading}</Headline>
            <p className="text-[var(--ink-2)]">
              {site.legalName}, {contact.place}.{" "}
              <a className="underline" href={`mailto:${site.contact.email}`}>{site.contact.email}</a>
              {" · "}
              <a className="underline" href={`tel:${site.contact.phone}`}>{site.contact.phoneDisplay}</a>
            </p>
          </section>
        </Container>
      </Slide>
    </main>
  );
}
