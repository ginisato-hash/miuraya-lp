"use client";

import { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import site from "@/data/site.json";
import type { SiteInfo } from "@/types/site";
import { getDictionary, otherLocale, localePath } from "@/lib/i18n";
import type { Locale } from "@/lib/i18n";
import Logo from "@/components/Logo/Logo";
import s from "@/styles/design.module.scss";

const siteInfo: SiteInfo = site;

export default function Header({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const targetLocale = otherLocale(locale);
  const targetPath = localePath(targetLocale);
  const isEn = locale === "en";

  // デスクトップは承認デザインの6項目 + お問い合わせ（現行サイトのヘッダー導線を維持）。
  // 予約はヒーロー下部の予約ピルが担う。スマホのメニューは現行どおり全項目を持つ。
  const primaryItems = [
    { href: "#about", label: dict.header.nav.about },
    { href: "#town", label: dict.header.nav.town },
    { href: "#rooms", label: dict.header.nav.rooms },
    { href: "#kansoshitsu", label: dict.header.nav.kansoshitsu },
    { href: "#precautions", label: dict.header.nav.precautions },
    { href: "#access", label: dict.header.nav.access },
  ];
  const desktopItems = [...primaryItems, { href: "#contact", label: dict.header.contactLabel }];
  const mobileItems = [
    ...primaryItems,
    { href: "#reservation", label: dict.header.nav.reservation },
    { href: "#contact", label: dict.header.contactLabel },
  ];

  const [isOpen, setIsOpen] = useState(false);
  const menuId = useId();
  const panelRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  const closeMenu = () => {
    setIsOpen(false);
    toggleRef.current?.focus();
  };

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    panelRef.current?.querySelector<HTMLElement>("a[href]")?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeMenu();
        return;
      }
      if (event.key !== "Tab") return;
      const panel = panelRef.current;
      if (!panel) return;
      const focusable = panel.querySelectorAll<HTMLElement>("a[href], button:not([disabled])");
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  // 言語切り替え時に現在のhash（#rooms等）を引き継ぐ。
  const handleLangSwitchClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (typeof window !== "undefined" && window.location.hash) {
      event.preventDefault();
      window.location.href = targetPath + window.location.hash;
    }
  };

  const langSwitchProps = {
    href: targetPath,
    hrefLang: targetLocale,
    lang: targetLocale,
    "aria-label": dict.header.langSwitchAriaLabel,
  };

  return (
    <header className={s.header}>
      <Link href={localePath(locale)} className={s.brand}>
        <Logo locale={locale} tone="white" alt={isEn ? siteInfo.nameEnFull : siteInfo.name} priority />
      </Link>
      <nav className={s["desktop-nav"]} aria-label={dict.header.navAriaLabel}>
        {desktopItems.map((item) => (
          <Link key={item.href} href={item.href}>
            {item.label}
          </Link>
        ))}
      </nav>
      <div className={s["nav-actions"]}>
        <a className={s.lang} {...langSwitchProps} onClick={handleLangSwitchClick}>
          {dict.header.langSwitchLabel}
        </a>
        <button
          ref={toggleRef}
          type="button"
          className={s["menu-toggle"]}
          aria-expanded={isOpen}
          aria-controls={menuId}
          onClick={() => setIsOpen((value) => !value)}
        >
          {isOpen ? dict.header.menuCloseLabel : dict.header.menuOpenLabel}
        </button>
        <div
          id={menuId}
          ref={panelRef}
          className={s["mobile-nav"]}
          role="dialog"
          aria-modal="true"
          aria-label={dict.header.navAriaLabel}
          hidden={!isOpen}
        >
          {mobileItems.map((item) => (
            <Link key={item.href} href={item.href} onClick={closeMenu}>
              {item.label}
            </Link>
          ))}
          <a
            {...langSwitchProps}
            onClick={(event) => {
              handleLangSwitchClick(event);
              closeMenu();
            }}
          >
            {dict.header.langSwitchLabel}
          </a>
        </div>
      </div>
    </header>
  );
}
