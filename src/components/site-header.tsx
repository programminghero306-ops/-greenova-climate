"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useLanguage } from "@/components/language-provider";

const menuItems = [
  { href: "/", label: { en: "Home", bn: "হোম" } },
  { href: "/solutions", label: { en: "Solutions", bn: "সমাধান" } },
  { href: "/about", label: { en: "About", bn: "আমাদের সম্পর্কে" } },
  { href: "/technology", label: { en: "Technology", bn: "প্রযুক্তি" } },
  { href: "/control-room", label: { en: "Control Room", bn: "কন্ট্রোল রুম" } },
  { href: "/investment-center", label: { en: "Investment Center", bn: "বিনিয়োগ কেন্দ্র" } },
] as const;

export function SiteHeader() {
  const { language, setLanguage } = useLanguage();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-emerald-900/40 bg-slate-950/95 text-white backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-4 sm:px-8 lg:px-10">
        <Link href="/" className="flex items-center gap-3">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-emerald-400 text-sm font-bold text-slate-950">
            G
          </span>
          <div className="leading-tight">
            <p className="text-base font-semibold tracking-wide text-white">Greenova</p>
            <p className="text-[11px] uppercase tracking-[0.2em] text-emerald-300">Climate Solutions</p>
          </div>
        </Link>

        <button
          type="button"
          className="inline-flex items-center rounded-md border border-slate-700 px-3 py-2 text-sm text-slate-200 hover:border-emerald-400 hover:text-white md:hidden"
          aria-expanded={open}
          aria-controls="main-menu"
          onClick={() => setOpen((v) => !v)}
        >
          Menu
        </button>

        <nav
          id="main-menu"
          className={`${open ? "flex" : "hidden"} absolute left-0 right-0 top-full flex-col gap-1 border-b border-slate-800 bg-slate-950 px-6 py-4 md:static md:flex md:flex-row md:items-center md:gap-1 md:border-0 md:bg-transparent md:p-0`}
        >
          {menuItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className={`rounded-md px-3 py-2 text-sm font-medium transition ${
                isActive(item.href)
                  ? "bg-emerald-400/10 text-emerald-300"
                  : "text-slate-300 hover:bg-white/5 hover:text-white"
              }`}
            >
              {item.label[language]}
            </Link>
          ))}

          <div className="mt-3 flex items-center gap-2 border-t border-slate-800 pt-3 md:ml-4 md:mt-0 md:border-l md:border-t-0 md:pl-4 md:pt-0">
            <span className="sr-only">Language</span>
            <button
              type="button"
              onClick={() => setLanguage("en")}
              aria-pressed={language === "en"}
              className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                language === "en"
                  ? "bg-emerald-400 text-slate-950"
                  : "border border-slate-600 text-slate-300 hover:border-emerald-300 hover:text-white"
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLanguage("bn")}
              aria-pressed={language === "bn"}
              className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                language === "bn"
                  ? "bg-emerald-400 text-slate-950"
                  : "border border-slate-600 text-slate-300 hover:border-emerald-300 hover:text-white"
              }`}
            >
              BN
            </button>
          </div>
        </nav>
      </div>
    </header>
  );
}
