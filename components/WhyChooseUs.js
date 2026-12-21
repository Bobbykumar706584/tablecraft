const facts = [
  ["Custom branding", "Hotel logos and branding options for selected products and packaging."],
  ["Trade terms", "FOB, CIF and other trade terms can be discussed on request."],
  ["Mixed containers", "Combine stainless steel, ceramic and biodegradable ranges in one shipment."],
  ["Product documentation", "Food-contact and compostability documentation can be discussed for applicable products."],
];

export default function WhyChooseUs() {
  return (
    <section className="section">
      <div className="wrap grid gap-10 md:grid-cols-[.8fr_1.2fr] md:gap-20">
        <div>
          <span className="eyebrow">Made for hospitality</span>
          <h2 className="section-title mt-4">One partner for the details that matter.</h2>
          <p className="mt-5 text-muted">A flexible tableware supply for hotels, resorts, restaurants and catering teams.</p>
        </div>
        <div className="grid gap-x-10 sm:grid-cols-2">
          {facts.map(([title, description]) => (
            <div key={title} className="border-b border-line py-5 first:pt-0 sm:pt-0">
              <h3 className="font-heading text-lg font-bold">{title}</h3>
              <p className="mt-2 text-sm text-muted">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
