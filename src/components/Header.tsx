"use client";

import { useEffect, useRef, useState } from "react";
import { wedding } from "@/data/wedding";
import { withBase } from "@/lib/paths";
import type { Locale } from "@/types/wedding";

interface HeaderProps {
  readonly locale: Locale;
}

const MENU_ID = "site-menu";

export function Header({ locale }: HeaderProps) {
  const [solid, setSolid] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const { nav, ui, couple } = wedding;
  const altLocale: Locale = locale === "en" ? "my" : "en";
  const altHref = withBase(altLocale === "my" ? "/my/" : "/");

  // Switch from transparent (over the hero) to a parchment bar after scrolling.
  useEffect(() => {
    const update = () => setSolid(window.scrollY > window.innerHeight * 0.55);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  const closeMenu = () => menuRef.current?.hidePopover?.();

  const initials = `${couple.bride.en.charAt(0)} & ${couple.groom.en.charAt(0)}`;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-[background-color,border-color,color] duration-500 ease-silk ${
        solid
          ? "border-b border-stone bg-ivory/90 text-teak backdrop-blur-md"
          : "surface-dark border-b border-transparent bg-transparent text-ivory"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <a
          href="#top"
          className="font-display text-2xl italic tracking-wide"
          aria-label={`${couple.bride[locale]} & ${couple.groom[locale]}`}
        >
          {initials}
        </a>

        <nav aria-label={locale === "en" ? "Primary" : "အဓိက လမ်းညွှန်"} className="hidden md:block">
          <ul className="flex items-center gap-8">
            {nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className={`eyebrow relative py-2 after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-center after:scale-x-0 after:bg-gold after:transition-transform after:duration-400 hover:after:scale-x-100 ${
                    solid ? "text-teak" : "text-ivory"
                  }`}
                >
                  {item.label[locale]}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={altHref}
            hrefLang={altLocale}
            lang={altLocale}
            aria-label={ui.languageSwitchLabel[locale]}
            className={`rounded-full border px-4 py-1.5 text-sm transition-colors duration-400 ${
              solid
                ? "border-gold/70 text-teak hover:bg-parchment"
                : "border-ivory/50 text-ivory hover:bg-ivory/10"
            }`}
          >
            {ui.languageSwitch[locale]}
          </a>

          <button
            type="button"
            popoverTarget={MENU_ID}
            aria-controls={MENU_ID}
            aria-label={locale === "en" ? "Open menu" : "မီနူးဖွင့်ရန်"}
            className="grid size-11 place-items-center rounded-full md:hidden"
          >
            <svg aria-hidden="true" width="22" height="14" viewBox="0 0 22 14" fill="none">
              <path d="M1 1h20M5 7h12M1 13h20" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile menu — native Popover API: light-dismiss, Esc to close, top layer. */}
      <div
        id={MENU_ID}
        ref={menuRef}
        popover="auto"
        className="nav-popover fixed inset-x-4 top-[4.5rem] m-0 w-auto rounded-sm border border-gold/50 bg-ivory p-2 text-teak shadow-[0_24px_60px_-30px_rgb(31_23_21/0.45)] md:hidden"
      >
        <nav aria-label={locale === "en" ? "Mobile navigation" : "မိုဘိုင်း လမ်းညွှန်"}>
          <ul className="divide-y divide-stone">
            {nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={closeMenu}
                  className="flex items-center justify-between px-4 py-4 font-display text-xl"
                >
                  {item.label[locale]}
                  <span aria-hidden="true" className="text-gold">
                    ◆
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
