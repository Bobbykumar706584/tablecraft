import Link from "next/link";
import PlateArtwork from "../../components/PlateArtwork";
import ExportProcess from "../../components/ExportProcess";

const capabilities = [
  ["A coordinated range", "Source stainless steel, ceramic and biodegradable tableware through one supplier."],
  ["For hospitality teams", "Product ranges suited to hotels, resorts, restaurants, caterers and food-service operations."],
  ["Flexible order planning", "Discuss mixed product requirements, quantities, finishes and destination details together."],
  ["Export conversations", "Review samples, packing requirements, trade terms and shipping documentation before confirming an order."],
];

export const metadata = {
  title: "About | Tablecraft Export",
  description: "Learn about Tablecraft Export's hospitality tableware ranges and export approach.",
};

export default function AboutPage() {
  return (
    <>
      <section className="wrap grid items-center gap-10 py-16 sm:py-20 md:grid-cols-[1.1fr_.9fr]">
        <div>
          <span className="eyebrow">About Tablecraft Export</span>
          <h1 className="display-title mt-6">Thoughtful tableware for <span className="text-celadon">hospitality.</span></h1>
          <p className="lead mt-6">We bring together three essential tableware categories for hospitality businesses: stainless steel, ceramic and biodegradable products.</p>
          <p className="mt-4 max-w-xl text-muted">Our approach is centred on understanding your requirements, aligning product specifications and planning an export order around your destination and needs.</p>
          <Link href="/contact" className="primary-btn mt-8">Discuss your requirements ↗</Link>
        </div>
        <PlateArtwork />
      </section>

      <section className="section">
        <div className="wrap">
          <span className="eyebrow">What we bring together</span>
          <h2 className="section-title mt-4 max-w-2xl">A practical supply range, built around your operation.</h2>
          <div className="mt-10 grid gap-px border border-line bg-line sm:grid-cols-2">
            {capabilities.map(([title, description], index) => (
              <article key={title} className="bg-white p-7 sm:p-9">
                <span className="font-heading text-sm font-bold text-celadon">0{index + 1}</span>
                <h3 className="mt-4 font-heading text-xl font-bold">{title}</h3>
                <p className="mt-3 text-muted">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <ExportProcess />

      <section className="wrap py-16 sm:py-20">
        <div className="max-w-3xl">
          <span className="eyebrow">Let’s work together</span>
          <h2 className="section-title mt-4">Tell us what your business needs.</h2>
          <p className="lead mt-4">From a single product category to a mixed shipment, start with your requirements and destination details.</p>
          <Link href="/contact" className="primary-btn mt-7">Contact Tablecraft Export ↗</Link>
        </div>
      </section>
    </>
  );
}
