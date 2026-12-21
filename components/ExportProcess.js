const steps = [
  ["Send your enquiry", "Tell us the products, quantities and destination port."],
  ["Approve a sample", "Confirm the finish, size, quality and branding before production."],
  ["Production & packing", "Products are prepared in export-grade cartons and checked before loading."],
  ["Shipping", "Choose sea or air freight with the required export documentation."],
];

export default function ExportProcess() {
  return (
    <section className="dark-band py-20 sm:py-24" id="export">
      <div className="wrap">
        <span className="eyebrow !text-celadon">A clear process</span>
        <h2 className="section-title mt-4 max-w-2xl">From first enquiry to port of delivery.</h2>
        <p className="lead mt-4 max-w-xl">A straightforward export process, with production, packing and shipping requirements discussed with you at every stage.</p>
        <ol className="mt-12 grid gap-9 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map(([title, description], index) => (
            <li key={title} className="border-t-2 border-celadon pt-4">
              <span className="font-heading text-sm font-bold text-celadon">STEP 0{index + 1}</span>
              <h3 className="mt-3 font-heading text-xl font-bold">{title}</h3>
              <p className="mt-2 text-sm text-white/70">{description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
