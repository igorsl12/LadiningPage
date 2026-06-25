"use client";

import { useEffect, useState } from "react";
import { brand, cta, nav } from "@/lib/content";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
        scrolled || open
          ? "border-b border-ardosia/10 bg-nevoa/85 backdrop-blur-md"
          : "border-b border-transparent"
      }`}
      style={{ height: "var(--header-h)" }}
    >
      <div className="container-page flex h-full items-center justify-between">
        <a href="#topo" className="group flex items-center gap-2" aria-label={`${brand.name} — início`}>
          {/* Marca: vértice geométrico desenhado em SVG */}
          <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden className="text-cume">
            <path d="M12 3 L21 20 L14 20 L12 15 L10 20 L3 20 Z" fill="currentColor" />
          </svg>
          <span className="text-lg font-semibold tracking-tight">{brand.name}</span>
        </a>

        <nav aria-label="Navegação principal" className="hidden items-center gap-8 md:flex">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-ardosia/70 transition-colors hover:text-ardosia"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a href={brand.ctaAnchor} className="btn-primary hidden px-5 py-2.5 text-sm sm:inline-flex">
            {cta.label}
          </a>

          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-ardosia/15 md:hidden"
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <span className="relative block h-3 w-4">
              <span
                className={`absolute left-0 top-0 h-0.5 w-4 bg-ardosia transition-transform ${
                  open ? "translate-y-[5px] rotate-45" : ""
                }`}
              />
              <span
                className={`absolute bottom-0 left-0 h-0.5 w-4 bg-ardosia transition-transform ${
                  open ? "-translate-y-[5px] -rotate-45" : ""
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      {/* Menu mobile */}
      {open && (
        <div id="menu-mobile" className="border-t border-ardosia/10 bg-nevoa md:hidden">
          <nav aria-label="Navegação principal" className="container-page flex flex-col py-4">
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="py-3 text-base font-medium text-ardosia/80"
              >
                {item.label}
              </a>
            ))}
            <a
              href={brand.ctaAnchor}
              onClick={() => setOpen(false)}
              className="btn-primary mt-3 w-full"
            >
              {cta.label}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
