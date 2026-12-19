"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { site } from "@/content/site";
import { products, type ProductId } from "@/content/products";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";

const focusableSelector = "a[href], button:not([disabled]), [tabindex]:not([tabindex='-1'])";

/** The product a path belongs to, if any: its page and header take the product colour. */
function productOf(path: string) {
  const id = path.split("/")[1];
  return id && Object.hasOwn(products, id) ? (id as ProductId) : undefined;
}

export function Nav() {
  const path = usePathname() ?? "/";
  const product = productOf(path);
  const whatsappHref = product ? site.contact.productWhatsapp[product] : site.cta.primary.href;
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const current = (href: string) => (path === href || path + "/" === href ? "page" : undefined);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const menu = menuRef.current;
    const menuItems = menu ? Array.from(menu.querySelectorAll<HTMLElement>(focusableSelector)) : [];
    const focusable = toggleRef.current ? [toggleRef.current, ...menuItems] : menuItems;
    focusable[0]?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
        return;
      }
      if (event.key !== "Tab" || focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  return (
    <header data-tone={product ? "accent" : "grey"} data-product={product}>
      <Container className="flex items-center justify-between gap-6 py-6">
        <div className="relative z-[60]"><Logo /></div>

        <nav className="hidden items-center gap-7 lg:flex" aria-label={site.navMenu.label}>
          {site.nav.map((item) => (
            <a key={item.href} href={item.href} className="navlink" aria-current={current(item.href)}>
              {item.label}
            </a>
          ))}
          <Button variant="primary" size="sm" href={whatsappHref}>{site.cta.primary.short}</Button>
        </nav>

        <button
          ref={toggleRef}
          type="button"
          aria-label={open ? site.navMenu.close : site.navMenu.open}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          onClick={() => setOpen((now) => !now)}
          className={`relative z-[60] flex size-12 items-center justify-center lg:hidden ${open ? "bg-[#111] text-white" : "bg-[var(--btn)] text-[var(--btn-ink)]"}`}
        >
          <span aria-hidden="true" className="grid gap-2">
            <span className={`block h-[3px] w-6 bg-current transition-transform duration-200 ${open ? "translate-y-[5.5px] rotate-45" : ""}`} />
            <span className={`block h-[3px] w-6 bg-current transition-transform duration-200 ${open ? "-translate-y-[5.5px] -rotate-45" : ""}`} />
          </span>
        </button>
      </Container>

      {open ? (
        <div
          ref={menuRef}
          id="mobile-navigation"
          data-tone="light"
          className="fixed inset-0 z-[55] overflow-y-auto px-[clamp(20px,4vw,56px)] pt-28 pb-10"
        >
          <nav aria-label={site.navMenu.label}>
            <ul className="rows">
              {site.nav.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    aria-current={current(item.href)}
                    onClick={() => setOpen(false)}
                    className="flex min-h-16 items-center py-2 font-display text-h2 font-bold no-underline"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="pt-8">
              <Button variant="primary" href={whatsappHref}>{site.cta.primary.label}</Button>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
