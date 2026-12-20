import { useEffect, useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import logo from "../assets/logo.png";
import { navLinks, PHONE_LABEL, PHONE_TEL } from "../utils/utils";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const solid = scrolled || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-150 ${
        solid
          ? "border-b border-border bg-surface/90 backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-4 px-5 sm:h-[72px] sm:px-8 lg:px-12">
        <a
          href="#accueil"
          aria-label="Dr Bouchra El Berhichi — Accueil"
          className="flex shrink-0 items-center rounded-control"
        >
          <img src={logo} alt="" width="669" height="373" className="h-11 w-auto sm:h-12" />
        </a>

        <nav aria-label="Navigation principale" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {navLinks.map((link, index) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  aria-current={index === 0 ? "page" : undefined}
                  className={`inline-flex h-10 items-center rounded-control px-3 text-label transition-colors duration-150 ${
                    index === 0
                      ? "font-semibold text-ink"
                      : "font-medium text-ink-secondary hover:text-ink"
                  }`}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={`tel:${PHONE_TEL}`}
            className="hidden h-10 items-center gap-2 rounded-control border border-border bg-surface px-4 text-label font-semibold text-ink transition-colors duration-150 hover:bg-canvas sm:inline-flex"
          >
            <Phone className="size-4" strokeWidth={1.5} aria-hidden="true" />
            Appeler le cabinet
          </a>

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            className="inline-flex size-11 items-center justify-center rounded-control border border-border bg-surface/90 text-ink transition-colors duration-150 hover:bg-canvas lg:hidden"
          >
            {open ? (
              <X className="size-5" strokeWidth={1.5} aria-hidden="true" />
            ) : (
              <Menu className="size-5" strokeWidth={1.5} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <nav
        id="menu-mobile"
        aria-label="Navigation mobile"
        hidden={!open}
        className="max-h-[calc(100svh-4rem)] overflow-y-auto border-t border-border bg-surface lg:hidden"
      >
        <ul className="mx-auto flex max-w-[1200px] flex-col px-5 py-2 sm:px-8">
          {navLinks.map((link, index) => (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                onClick={() => setOpen(false)}
                aria-current={index === 0 ? "page" : undefined}
                className={`flex min-h-12 items-center rounded-control px-3 text-body transition-colors duration-150 hover:bg-canvas ${
                  index === 0
                    ? "font-semibold text-ink"
                    : "font-medium text-ink-secondary hover:text-ink"
                }`}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="mx-auto max-w-[1200px] px-5 pb-4 sm:px-8">
          <a
            href={`tel:${PHONE_TEL}`}
            onClick={() => setOpen(false)}
            className="flex h-11 items-center justify-center gap-2 rounded-control border border-border bg-surface px-4 text-label font-semibold text-ink transition-colors duration-150 hover:bg-canvas"
          >
            <Phone className="size-4" strokeWidth={1.5} aria-hidden="true" />
            Appeler le cabinet · {PHONE_LABEL}
          </a>
        </div>
      </nav>
    </header>
  );
}
