"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { COMPANY, NAV_LINKS } from "@/lib/constants";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        scrolled
          ? "border-b border-border bg-white/95 py-0 shadow-sm backdrop-blur-md"
          : "border-b border-transparent bg-transparent py-0"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 transition-[padding] duration-500">
        <Link href="#" className="flex items-center gap-3" onClick={() => setMenuOpen(false)}>
          <Image
            src="/logo-light.png"
            alt={COMPANY.name}
            width={48}
            height={48}
            className="h-11 w-11 object-contain"
            priority
          />
          <div className="hidden sm:block">
            <p className="text-sm font-bold tracking-wide text-brand-charcoal uppercase">
              {COMPANY.shortName}
            </p>
            <p className="text-[10px] tracking-widest text-muted uppercase">
              {COMPANY.tagline}
            </p>
          </div>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="nav-link text-sm font-medium text-brand-charcoal transition-colors hover:text-brand-yellow-hover"
            >
              {link.label}
            </a>
          ))}
          <a
            href={COMPANY.facebookMessengerUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-subtle rounded-full bg-brand-yellow px-5 py-2.5 text-sm font-semibold text-brand-dark hover:bg-brand-yellow-hover"
          >
            Message Us
          </a>
        </nav>

        <button
          type="button"
          className="flex flex-col gap-1.5 p-2 md:hidden"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span
            className={`block h-0.5 w-6 bg-brand-charcoal transition-transform ${menuOpen ? "translate-y-2 rotate-45" : ""}`}
          />
          <span
            className={`block h-0.5 w-6 bg-brand-charcoal transition-opacity ${menuOpen ? "opacity-0" : ""}`}
          />
          <span
            className={`block h-0.5 w-6 bg-brand-charcoal transition-transform ${menuOpen ? "-translate-y-2 -rotate-45" : ""}`}
          />
        </button>
      </div>

      <div
        className={`overflow-hidden border-t border-border bg-white transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] md:hidden ${
          menuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0 border-transparent"
        }`}
      >
        <div className="px-6 py-6">
          <nav className="flex flex-col gap-4">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-base font-medium text-brand-charcoal"
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <a
              href={COMPANY.facebookMessengerUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 rounded-full bg-brand-yellow px-5 py-3 text-center text-sm font-semibold text-brand-dark"
              onClick={() => setMenuOpen(false)}
            >
              Message Us on Facebook
            </a>
          </nav>
        </div>
      </div>
    </header>
  );
}
