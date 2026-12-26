//
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#1f3d36] text-[#eef0ef]">
      {/* Main Footer */}
      <div className="mx-auto max-w-7xl px-5 pb-12 pt-16 sm:px-8 lg:pb-16 lg:pt-20">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link
              href="/"
              className="inline-block font-heading text-3xl font-bold tracking-tight"
            >
              Tablecraft<span className="text-[#a8c7ba]">.</span>
            </Link>

            <p className="mt-5 max-w-md text-sm leading-7 text-[#c5d4ce]">
              Your trusted partner for premium hotel tableware and hospitality
              supplies. We bring quality, craftsmanship and reliability to
              tables around the world.
            </p>

            <div className="mt-7">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#a8c7ba]">
                Our expertise
              </p>
              <p className="mt-3 text-sm text-[#eef0ef]/80">
                Crockery · Cutlery · Buffet Equipment
              </p>
            </div>
          </div>

          {/* Quick Links */}

          {/* Quick Links */}
          <div>
            <h3 className="font-heading text-lg font-semibold">Quick Links</h3>

            <ul className="mt-6 space-y-4 text-sm text-[#c5d4ce]">
              <li>
                <Link href="/" className="transition hover:text-white">
                  Home
                </Link>
              </li>

              <li>
                <Link href="/about" className="transition hover:text-white">
                  About Us
                </Link>
              </li>

              <li>
                <Link href="/contact" className="transition hover:text-white">
                  Contact Us
                </Link>
              </li>
            </ul>

            {/* Catalogues */}
            <h3 className="mt-8 font-heading text-lg font-semibold">
              Our Catalogues
            </h3>

            <ul className="mt-5 space-y-4 text-sm text-[#c5d4ce]">
              <li>
                <a
                  href="/catalogue/tableware.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition hover:text-white"
                >
                  Tableware ↗
                </a>
              </li>

              <li>
                <a
                  href="/catalogue/buffet-catering.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition hover:text-white"
                >
                  Buffet Catering ↗
                </a>
              </li>

              <li>
                <a
                  href="/catalogue/takeaway-supplies.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition hover:text-white"
                >
                  Takeaway & Supplies ↗
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-heading text-lg font-semibold">Get in Touch</h3>

            <div className="mt-6 space-y-5 text-sm">
              <div>
                <p className="mb-2 text-xs uppercase tracking-wider text-[#a8c7ba]">
                  Email
                </p>
                <a
                  href="mailto:info@indiantableware.com"
                  className="break-all text-[#c5d4ce] transition hover:text-white"
                >
                  info@indiantableware.com
                </a>
              </div>

              <div>
                <p className="mb-2 text-xs uppercase tracking-wider text-[#a8c7ba]">
                  Phone
                </p>
                <a
                  href="tel:+919990941015"
                  className="text-[#c5d4ce] transition hover:text-white"
                >
                  +91 99909 41015
                </a>
              </div>

              <div>
                <p className="mb-2 text-xs uppercase tracking-wider text-[#a8c7ba]">
                  Location
                </p>
                <p className="leading-6 text-[#c5d4ce]">New Delhi, India</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-14 flex flex-col gap-5 border-t border-white/15 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-heading text-xl font-semibold">
              Looking for a reliable tableware partner?
            </p>
            <p className="mt-2 text-sm text-[#c5d4ce]">
              Let&apos;s discuss your hospitality requirements.
            </p>
          </div>

          <Link
            href="/contact"
            className="inline-flex w-fit items-center gap-3 bg-[#eef0ef] px-6 py-3.5 text-sm font-semibold text-[#1f3d36] transition hover:bg-[#c8d9d0]"
          >
            Send an Enquiry
            <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-white/15">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-6 text-xs text-[#c5d4ce] sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>
            © {new Date().getFullYear()} Tablecraft Export. All rights reserved.
          </p>

          <p>A brand of A &amp; T Exports · New Delhi, India</p>
        </div>
      </div>
    </footer>
  );
}
