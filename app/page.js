import Link from "next/link";
import PlateArtwork from "../components/PlateArtwork";
import ProductRanges from "../components/ProductRanges";
import ExportProcess from "../components/ExportProcess";
import WhyChooseUs from "../components/WhyChooseUs";

export default function HomePage() {
  return (
    <>
      <section className="wrap grid items-center gap-10 py-14 sm:py-20 md:grid-cols-[1.08fr_.92fr] md:gap-12">
        <div className="max-w-xl">
          <span className="eyebrow">Hospitality tableware · Global supply</span>
          <h1 className="display-title mt-6">Tableware for hotels, <span className="text-celadon">shipped</span> to your door.</h1>
          <p className="lead mt-6">We manufacture and export stainless steel, ceramic and biodegradable tableware to hotels, resorts, restaurants and caterers worldwide. One supplier, one shipment, three materials.</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/contact" className="primary-btn">Request a quote <span className="ml-3">↗</span></Link>
            <a href="#ranges" className="outline-btn">Explore the ranges</a>
          </div>
          <div className="mt-10 flex flex-wrap gap-x-7 gap-y-2 border-t border-line pt-5 font-heading text-xs font-semibold uppercase tracking-wider text-muted">
            <span>01 · Stainless steel</span><span>02 · Ceramic</span><span>03 · Plant fibre</span>
          </div>
        </div>
        <div className="py-4"><PlateArtwork /></div>
      </section>

      <ProductRanges />
      <ExportProcess />
      <WhyChooseUs />

      <section className="wrap py-16 sm:py-20">
        <div className="flex flex-col items-start justify-between gap-7 bg-[#E2E8E5] p-7 sm:p-11 md:flex-row md:items-center">
          <div className="max-w-xl">
            <span className="eyebrow">Start a conversation</span>
            <h2 className="section-title mt-4">Planning your next tableware order?</h2>
            <p className="mt-3 text-muted">Share your product requirements and destination. We’ll help you take the next step.</p>
          </div>
          <Link href="/contact" className="primary-btn shrink-0">Talk to our team ↗</Link>
        </div>
      </section>
    </>
  );
}
