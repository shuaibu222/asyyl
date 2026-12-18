import { site } from "@/content/site";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";

export function Footer() {
  return (
    <footer data-tone="dark" className="py-14">
      <Container className="grid gap-12">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="grid content-start justify-items-start gap-6 md:col-span-6">
            <Logo />
            <p>{site.footer.line}</p>
          </div>
          {site.footer.groups.map((group) => (
            <nav key={group.title} aria-label={group.title} className="grid content-start gap-2 md:col-span-3">
              <p className="font-display text-h3 font-bold">{group.title}</p>
              <ul className="grid">
                {group.links.map((item) => (
                  <li key={item.href}>
                    <a href={item.href} className="navlink">{item.label}</a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <p className="border-t-[3px] border-[var(--line)] pt-8 text-small">{site.footer.copyright}</p>
      </Container>
    </footer>
  );
}
