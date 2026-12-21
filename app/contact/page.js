import ContactForm from "../../components/ContactForm";

export const metadata = {
  title: "Contact | Tablecraft Export",
  description: "Request a quote for stainless steel, ceramic and biodegradable hospitality tableware.",
};

export default function ContactPage() {
  return (
    <>
      <section className="wrap grid gap-8 py-14 sm:py-20 md:grid-cols-[1fr_.72fr] md:items-end">
        <span className="eyebrow">Contact our team</span>
        <h1 className="display-title mt-6 max-w-3xl">Let’s plan your <span className="text-celadon">next order.</span></h1>
        <p className="lead mt-6 max-w-2xl">Share a few details about your business, destination and product requirements. We’ll use them to understand the enquiry.</p>
        <div className="contact-photo-wrap">
          <img src="https://cdn.sanity.io/images/be6sw5hj/production/6a8c4f58dcc0331f11e47d56940a8136757641c1-1800x1800.jpg?auto=format&fit=max&q=80" alt="A refined table setting with ceramic plates and stainless-steel flatware" loading="lazy" />
        </div>
      </section>

      <section className="section">
        <div className="wrap grid gap-12 md:grid-cols-[.72fr_1.28fr] md:gap-20">
          <aside>
            <span className="eyebrow">Get in touch</span>
            <h2 className="mt-4 font-heading text-2xl font-bold">Request a quotation</h2>
            <p className="mt-4 text-muted">For product availability, specifications, quantities and export enquiries, send us your details.</p>
            <div className="mt-8 border-t border-line pt-6">
              <p className="font-heading text-xs font-bold uppercase tracking-widest text-muted">Email</p>
              <p className="mt-2 text-muted">Use the quote form and your enquiry will be delivered to our sales inbox.</p>
              <p className="mt-2 text-xs text-muted">We will reply to the email address you provide.</p>
            </div>
            <div className="mt-7 border-t border-line pt-6">
              <p className="font-heading text-xs font-bold uppercase tracking-widest text-muted">Product ranges</p>
              <p className="mt-2 text-muted">Stainless steel · Ceramic · Biodegradable</p>
            </div>
          </aside>
          <div className="card-surface p-6 sm:p-9">
            <h2 className="mb-7 font-heading text-2xl font-bold">Send an enquiry</h2>
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
