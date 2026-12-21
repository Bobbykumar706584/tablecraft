"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-canvas/95 backdrop-blur">
      <div className="wrap flex h-[72px] items-center justify-between">
        <Link href="/" className="font-heading text-[21px] font-bold tracking-tight" onClick={() => setMenuOpen(false)}>
          Tablecraft <span className="text-celadon">Export.</span>
        </Link>

        <nav className="hidden items-center gap-9 md:flex" aria-label="Main navigation">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`font-heading text-sm font-semibold transition-colors hover:text-forest ${
                pathname === link.href ? "text-ink" : "text-muted"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <Link href="/contact" className="primary-btn !min-h-[42px] !px-5">Request a quote</Link>
        </nav>

        <button
          type="button"
          className="flex h-11 w-11 flex-col items-center justify-center gap-[5px] border border-line md:hidden"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span className={`h-[2px] w-5 bg-ink transition-transform ${menuOpen ? "translate-y-[3.5px] rotate-45" : ""}`} />
          <span className={`h-[2px] w-5 bg-ink transition-opacity ${menuOpen ? "opacity-0" : ""}`} />
          <span className={`h-[2px] w-5 bg-ink transition-transform ${menuOpen ? "-translate-y-[3.5px] -rotate-45" : ""}`} />
        </button>
      </div>

      {menuOpen && (
        <nav className="border-t border-line bg-canvas px-[18px] py-4 md:hidden" aria-label="Mobile navigation">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className={`block border-b border-line py-3 font-heading text-base font-semibold ${
                pathname === link.href ? "text-forest" : "text-muted"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <Link href="/contact" onClick={() => setMenuOpen(false)} className="primary-btn mt-4 w-full">
            Request a quote
          </Link>
        </nav>
      )}
    </header>
  );
}
