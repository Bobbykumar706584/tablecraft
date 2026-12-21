import Link from "next/link";

export default function Footer() {
  return (
    <footer className="dark-band py-9">
      <div className="wrap flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
        <div>
          <Link href="/" className="font-heading text-xl font-bold">Tablecraft Export.</Link>
          <p className="mt-1 text-sm text-white/65">Hotel tableware, shipped worldwide.</p>
        </div>
        <div className="flex flex-wrap gap-x-6 gap-y-2 font-heading text-sm text-white/75">
          <Link href="/" className="hover:text-white">Home</Link>
          <Link href="/about" className="hover:text-white">About</Link>
          <Link href="/contact" className="hover:text-white">Contact</Link>
          <a href="mailto:sales@tablecraft-export.example" className="hover:text-white">Email us</a>
        </div>
        <p className="text-xs text-white/55">© {new Date().getFullYear()} Tablecraft Export</p>
      </div>
    </footer>
  );
}
