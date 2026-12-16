import { site } from "@/content/site";
import { Container } from "@/components/ui/Container";

export function Footer() {
  return (
    <footer data-tone="light" className="border-t border-[var(--line)] bg-[var(--bg-2)] py-16 md:py-20">
      <Container className="grid gap-12">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="grid content-start gap-4 md:col-span-6">
            <a href="/" className="flex min-h-11 items-center gap-3 font-display text-h3 font-semibold">
              <img src="/brand/asyyl-mark.svg" alt="" width="32" height="27" className="h-[27px] w-8" />
              <span>{site.name}</span>
            </a>
            <p className="text-small text-[var(--ink-2)]">{site.footer.line}</p>
          </div>
          {site.footer.groups.map((group) => (
            <nav key={group.title} aria-label={group.title} className="grid content-start gap-2 md:col-span-3">
              <p className="text-small font-semibold">{group.title}</p>
              <ul className="grid">
                {group.links.map((item) => (
                  <li key={item.href}>
                    <a href={item.href} className="flex min-h-11 items-center text-small text-[var(--ink-2)] hover:text-[var(--ink)]">
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <p className="border-t border-[var(--line)] pt-8 text-small text-[var(--ink-2)]">{site.footer.copyright}</p>
      </Container>
    </footer>
  );
}
