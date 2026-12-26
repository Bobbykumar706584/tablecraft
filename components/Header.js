"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

const catalogLinks = [
  {
    label: "Tableware",
    href: "/catalogue/tableware.pdf",
  },
  {
    label: "Buffet Catering",
    href: "/catalogue/buffet-catering.pdf",
  },
  {
    label: "Takeaway & Supplies",
    href: "/catalogue/takeaway-supplies.pdf",
  },
];

export default function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [catalogOpen, setCatalogOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-canvas/95 backdrop-blur">
      <div className="wrap flex h-[72px] items-center justify-between">
        {/* Logo */}
        <Link
          href="/"
          className="font-heading text-[21px] font-bold tracking-tight"
          onClick={() => {
            setMenuOpen(false);
            setCatalogOpen(false);
          }}
        >
          Tablecraft <span className="text-celadon">Export.</span>
        </Link>

        {/* Desktop Navigation */}
        <nav
          className="hidden items-center gap-9 md:flex"
          aria-label="Main navigation"
        >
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

          {/* Catalog Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setCatalogOpen(true)}
            onMouseLeave={() => setCatalogOpen(false)}
          >
            <button
              type="button"
              onClick={() => setCatalogOpen((open) => !open)}
              aria-expanded={catalogOpen}
              aria-haspopup="true"
              className="flex items-center gap-2 font-heading text-sm font-semibold text-muted transition-colors hover:text-forest"
            >
              Catalog
              <span
                className={`text-xs transition-transform duration-200 ${
                  catalogOpen ? "rotate-180" : ""
                }`}
              >
                ↓
              </span>
            </button>

            {catalogOpen && (
              <div className="absolute left-0 top-full w-[230px] pt-3">
                <div className="border border-line bg-canvas p-2 shadow-xl">
                  {catalogLinks.map((item) => (
                    <a
                      key={item.label}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setCatalogOpen(false)}
                      className="block px-4 py-3 font-heading text-sm font-semibold text-muted transition-colors hover:bg-forest/5 hover:text-forest"
                    >
                      {item.label}
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>

          <Link href="/contact" className="primary-btn !min-h-[42px] !px-5">
            Request a quote
          </Link>
        </nav>

        {/* Mobile Menu Button */}
        <button
          type="button"
          className="flex h-11 w-11 flex-col items-center justify-center gap-[5px] border border-line md:hidden"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span
            className={`h-[2px] w-5 bg-ink transition-transform ${
              menuOpen ? "translate-y-[3.5px] rotate-45" : ""
            }`}
          />
          <span
            className={`h-[2px] w-5 bg-ink transition-opacity ${
              menuOpen ? "opacity-0" : ""
            }`}
          />
          <span
            className={`h-[2px] w-5 bg-ink transition-transform ${
              menuOpen ? "-translate-y-[3.5px] -rotate-45" : ""
            }`}
          />
        </button>
      </div>

      {/* Mobile Navigation */}
      {menuOpen && (
        <nav
          className="border-t border-line bg-canvas px-[18px] py-4 md:hidden"
          aria-label="Mobile navigation"
        >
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

          {/* Mobile Catalog Dropdown */}
          <div className="border-b border-line">
            <button
              type="button"
              onClick={() => setCatalogOpen((open) => !open)}
              aria-expanded={catalogOpen}
              className="flex w-full items-center justify-between py-3 font-heading text-base font-semibold text-muted"
            >
              Catalog
              <span
                className={`transition-transform ${
                  catalogOpen ? "rotate-180" : ""
                }`}
              >
                ↓
              </span>
            </button>

            {catalogOpen && (
              <div className="pb-3 pl-4">
                {catalogLinks.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => {
                      setMenuOpen(false);
                      setCatalogOpen(false);
                    }}
                    className="block py-2.5 text-sm font-medium text-muted transition-colors hover:text-forest"
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            )}
          </div>

          <Link
            href="/contact"
            onClick={() => {
              setMenuOpen(false);
              setCatalogOpen(false);
            }}
            className="primary-btn mt-4 w-full"
          >
            Request a quote
          </Link>
        </nav>
      )}
    </header>
  );
}
