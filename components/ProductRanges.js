const products = [
  {
    number: "01",
    name: "Stainless steel",
    description: "Durable pieces designed for the pace of professional hospitality and daily commercial dishwashing.",
    image: "https://cdn.sanity.io/images/be6sw5hj/production/6a8c4f58dcc0331f11e47d56940a8136757641c1-1800x1800.jpg?auto=format&fit=max&q=80",
    alt: "Stainless steel cutlery arranged with layered ceramic plates",
    items: ["Cutlery sets and flatware", "Chafing dishes and buffet ware", "Trays, bowls and serving pieces", "Mirror or satin finish"],
  },
  {
    number: "02",
    name: "Ceramic",
    description: "Plates and cups with the weight, finish and presentation guests expect from a memorable dining experience.",
    image: "https://www.amefa.fr/19677-zoom_default/product.jpg",
    alt: "Blue ceramic plates with polished stainless-steel cutlery",
    items: ["Dinner, side and soup plates", "Tea and coffee sets", "Bowls and ramekins", "Plain white or custom glaze"],
  },
  {
    number: "03",
    name: "Biodegradable",
    description: "Considered disposable tableware for events, room service, catering and takeaway operations.",
    image: "https://cdn11.bigcommerce.com/s-b9pwig4brj/images/stencil/1280x1280/products/152/1049/Multiproduct_3__99190.1728302286.jpg?c=1",
    alt: "Natural-fibre disposable plates, bowls and serving pieces",
    items: ["Plant-fibre plates and bowls", "Cups, lids and containers", "Wooden and plant-based cutlery", "Compostable packaging"],
  },
];

export default function ProductRanges() {
  return (
    <section className="section" id="ranges">
      <div className="wrap">
        <span className="eyebrow">Our collections</span>
        <div className="mt-4 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <h2 className="section-title max-w-xl">Three materials.<br />One dependable supplier.</h2>
          <p className="lead max-w-md !text-base">Mix ranges in a single order to equip a dining room, buffet and takeaway counter with one coordinated shipment.</p>
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-3 md:gap-4">
          {products.map((product) => (
            <article key={product.name} className="product-card">
              <div className="product-image-wrap">
                <img src={product.image} alt={product.alt} className="product-image" loading="lazy" />
                <span className="product-image-number">{product.number}</span>
              </div>
              <div className="p-6 sm:p-7">
                <p className="mb-2 font-heading text-xs font-bold tracking-[.15em] text-celadon">{product.number} / RANGE</p>
                <h3 className="font-heading text-2xl font-bold">{product.name}</h3>
                <p className="mt-3 min-h-[82px] text-[15px] text-muted">{product.description}</p>
                <ul className="mt-5 space-y-2 border-t border-line pt-5 text-sm text-muted">
                  {product.items.map((item) => <li key={item} className="flex gap-2"><span className="text-celadon">—</span>{item}</li>)}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
