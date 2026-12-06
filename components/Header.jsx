"use client";

import { Link, usePathname } from "@i18n/routing";
import { SITE } from "@lib/site";
import { useLenis } from "lenis/react";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import CopyEmail from "./CopyEmail";
import LanguageSwitcher from "./LanguageSwitcher";
import ThemeToggle from "./ThemeToggle";

const NAV = [
  { href: "/projects", key: "work" },
  { href: "/archive", key: "archive" },
  { href: "/parcours", key: "path" },
  { href: "/blog", key: "notes" },
];

const Header = () => {
  const t = useTranslations("Nav");
  const tc = useTranslations("Contact");
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const lenis = useLenis((l) => setScrolled(l.scroll > 24));

  useEffect(() => setOpen(false), [pathname]);

  // Open menu: freeze the page behind it, close on Escape.
  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    root.classList.add("menu-open");
    lenis?.stop();
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      root.classList.remove("menu-open");
      lenis?.start();
      window.removeEventListener("keydown", onKey);
    };
  }, [open, lenis]);

  const isActive = (href) => pathname === href || pathname.startsWith(`${href}/`);
  const close = () => setOpen(false);

  return (
    <>
      <header className={`site-header sticky top-0 z-50 ${scrolled || open ? "is-scrolled" : ""}`}>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-full focus:bg-foreground focus:px-4 focus:py-2 focus:text-sm focus:text-background"
        >
          {t("skip")}
        </a>
        <div className="shell flex h-16 items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-2.5" aria-label={SITE.name}>
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-foreground text-[0.7rem] font-semibold tracking-tight text-background">
              {SITE.initials}
            </span>
            <span className="hidden text-sm font-medium tracking-tight sm:inline">{SITE.name}</span>
          </Link>

          <nav className="hidden md:block" aria-label="Main">
            <ul className="flex items-center gap-7 text-sm">
              {NAV.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="nav-link"
                    aria-current={isActive(item.href) ? "page" : undefined}
                  >
                    {t(item.key)}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <LanguageSwitcher />
            <ThemeToggle />
            {/* Wrapper carries the visibility: .btn sets its own display and would override "hidden". */}
            <span className="ml-1 hidden md:inline-flex">
              <a href="#contact" className="btn btn-solid btn-sm">
                {t("cta")}
              </a>
            </span>
            <button
              type="button"
              className="icon-btn md:hidden"
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label={open ? t("close") : t("open")}
              onClick={() => setOpen((v) => !v)}
            >
              <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
                {open ? <path d="M4 4l8 8M12 4l-8 8" /> : <path d="M2.5 5.5h11M2.5 10.5h11" />}
              </svg>
            </button>
          </div>
        </div>
      </header>

      {/* Outside <header>: its backdrop-filter would trap a fixed child inside the header box. */}
      {open && (
        <div id="mobile-nav" className="mnav md:hidden" data-lenis-prevent>
          <nav className="shell mnav__inner" aria-label="Mobile">
            <ul>
              {[...NAV, { href: "#contact", key: "contact" }].map((item, i) => (
                <li key={item.href} style={{ "--i": i }} className="mnav__item">
                  {item.href.startsWith("#") ? (
                    <a href={item.href} onClick={close} className="mnav__link">
                      {t(item.key)}
                    </a>
                  ) : (
                    <Link
                      href={item.href}
                      onClick={close}
                      aria-current={isActive(item.href) ? "page" : undefined}
                      className="mnav__link"
                    >
                      {t(item.key)}
                    </Link>
                  )}
                </li>
              ))}
            </ul>

            <div className="mnav__foot">
              <p className="eyebrow">{t("reach")}</p>
              <CopyEmail email={SITE.email} label={tc("copy")} copiedLabel={tc("copied")} />
              <div className="flex gap-6 text-sm">
                {SITE.socials.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-underline"
                  >
                    {social.name}
                  </a>
                ))}
              </div>
            </div>
          </nav>
        </div>
      )}
    </>
  );
};

export default Header;
