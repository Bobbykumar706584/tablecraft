import OurClients from "../../components/OurClients";

const highlights = [
  {
    number: "2019",
    title: "Established",
    description: "Building trusted relationships in the hospitality industry.",
  },
  {
    number: "Global",
    title: "Export reach",
    description:
      "Serving hospitality businesses in India and international markets.",
  },
  {
    number: "360°",
    title: "Tableware solutions",
    description:
      "From everyday crockery to complete buffet and serving supplies.",
  },
];

const capabilities = [
  {
    number: "01",
    title: "Manufacturing",
    description:
      "We pay close attention to materials, finish and consistency to create tableware suited to the demands of everyday hospitality.",
  },
  {
    number: "02",
    title: "Trading",
    description:
      "Our wide product selection makes it easier to source crockery, cutlery, glassware and hospitality supplies from one partner.",
  },
  {
    number: "03",
    title: "Exporting",
    description:
      "We serve customers globally with careful packing, clear documentation and dependable delivery.",
  },
];

const reasons = [
  {
    title: "Consistent quality",
    description: "Products selected and checked for everyday commercial use.",
  },
  {
    title: "A wide product range",
    description:
      "Tableware for fine dining, casual restaurants, buffets and banquets.",
  },
  {
    title: "Flexible supply",
    description:
      "Support for repeat requirements, bulk orders and large hospitality projects.",
  },
  {
    title: "Customer focused",
    description:
      "Guidance from product selection through to after-sales service.",
  },
];

export default function AboutPage() {
  return (
    <main className="overflow-hidden bg-[#eef0ef] text-[#1c2b2e]">
      {/* Hero */}
      <section className="relative px-5 pb-20 pt-20 sm:px-8 lg:px-16 lg:pb-28 lg:pt-28">
        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <p className="mb-6 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.25em] text-[#7fa99b]">
              <span className="h-px w-10 bg-[#7fa99b]" />
              About A &amp; T Exports
            </p>

            <h1 className="max-w-3xl font-heading text-5xl font-semibold leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl">
              Crafting the table behind{" "}
              <span className="font-serif font-normal italic text-[#7fa99b]">
                great hospitality.
              </span>
            </h1>

            <p className="mt-8 max-w-xl text-lg leading-8 text-[#55666a]">
              A memorable meal begins before the first bite. The plate, the
              glass and the spoon in a guest&apos;s hand all shape how food is
              seen, served and remembered.
            </p>

            <a
              href="#our-story"
              className="mt-10 inline-flex items-center gap-3 border-b border-[#1c2b2e] pb-2 text-sm font-semibold transition hover:border-[#7fa99b] hover:text-[#7fa99b]"
            >
              Discover our story <span aria-hidden="true">↗</span>
            </a>
          </div>

          {/* Decorative tableware artwork */}
          <div className="relative mx-auto flex aspect-square w-full max-w-[530px] items-center justify-center">
            <div className="absolute inset-0 rounded-full bg-[#dce5df]" />
            <div className="absolute inset-[8%] rounded-full border border-[#7fa99b]/40" />
            <div className="absolute inset-[16%] rounded-full border border-[#7fa99b]/50" />
            <div className="relative flex aspect-square w-[65%] items-center justify-center rounded-full border border-[#cdd4d3] bg-white shadow-[0_25px_70px_rgba(28,43,46,0.13)]">
              <div className="flex aspect-square w-[78%] items-center justify-center rounded-full border border-[#cdd4d3]">
                <div className="flex aspect-square w-[72%] items-center justify-center rounded-full border border-[#e1e6e3]">
                  <div className="h-3 w-3 rounded-full bg-[#7fa99b]" />
                </div>
              </div>
            </div>
            <div className="absolute bottom-[12%] right-[2%] rounded-sm bg-[#1f3d36] px-5 py-4 text-[#eef0ef] shadow-xl">
              <p className="text-[10px] uppercase tracking-[0.2em] text-[#a8c7ba]">
                Since
              </p>
              <p className="mt-1 font-heading text-3xl font-semibold">2019</p>
            </div>
            <div className="absolute left-[2%] top-[18%] h-12 w-12 rounded-full border border-[#7fa99b]/60" />
          </div>
        </div>
      </section>

      {/* Highlights */}
      <section className="border-y border-[#cdd4d3] bg-white px-5 py-12 sm:px-8 lg:px-16">
        <div className="mx-auto grid max-w-7xl gap-10 sm:grid-cols-3">
          {highlights.map((item) => (
            <div key={item.title} className="border-l border-[#7fa99b] pl-6">
              <p className="font-heading text-4xl font-semibold text-[#1f3d36]">
                {item.number}
              </p>
              <h3 className="mt-2 font-semibold">{item.title}</h3>
              <p className="mt-2 max-w-xs text-sm leading-6 text-[#55666a]">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Our Story */}
      <section id="our-story" className="px-5 py-20 sm:px-8 lg:px-16 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.75fr_1.25fr]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#7fa99b]">
              Where it began
            </p>
            <h2 className="mt-5 font-heading text-4xl font-semibold leading-tight sm:text-5xl">
              Our story is built around the art of serving.
            </h2>
          </div>

          <div className="space-y-6 text-base leading-8 text-[#55666a]">
            <p>
              Established in <strong className="text-[#1c2b2e]">2019</strong>,
              <strong className="text-[#1c2b2e]"> A &amp; T Exports</strong> is
              a New Delhi-based manufacturer, trader and exporter of tableware
              and hospitality supplies, and the sole owner of{" "}
              <a
                href="https://indiantableware.com"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#1f3d36] underline decoration-[#7fa99b] underline-offset-4"
              >
                indiantableware.com
              </a>
              .
            </p>

            <p>
              From our office in Punjabi Bagh and our factory at H.S.I.I.D.C.,
              Kundli, Haryana, we serve hotels, restaurants and caterers across
              India and around the world.
            </p>

            <p>
              Our crockery, cutlery, glassware, serveware and buffet equipment
              combine elegant design with the strength busy commercial kitchens
              demand. We understand that every detail matters when creating a
              memorable dining experience.
            </p>

            <div className="grid gap-5 border-t border-[#cdd4d3] pt-8 sm:grid-cols-2">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-[#7fa99b]">
                  Corporate office
                </p>
                <p className="mt-2 font-semibold text-[#1c2b2e]">
                  Punjabi Bagh, New Delhi
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-[#7fa99b]">
                  Manufacturing facility
                </p>
                <p className="mt-2 font-semibold text-[#1c2b2e]">
                  H.S.I.I.D.C., Kundli, Haryana
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What We Do */}
      <section className="bg-[#1f3d36] px-5 py-20 text-[#eef0ef] sm:px-8 lg:px-16 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#a8c7ba]">
              Our capabilities
            </p>
            <h2 className="mt-5 font-heading text-4xl font-semibold sm:text-5xl">
              What we do, we do with purpose.
            </h2>
            <p className="mt-5 leading-7 text-[#c5d4ce]">
              One partner for sourcing, manufacturing and supplying tableware
              solutions for the hospitality industry.
            </p>
          </div>

          <div className="mt-14 grid gap-px overflow-hidden border border-white/15 bg-white/15 md:grid-cols-3">
            {capabilities.map((item) => (
              <div
                key={item.number}
                className="bg-[#1f3d36] p-8 transition hover:bg-[#294b42] sm:p-10"
              >
                <span className="text-sm text-[#a8c7ba]">{item.number}</span>
                <h3 className="mt-12 font-heading text-2xl font-semibold">
                  {item.title}
                </h3>
                <p className="mt-5 text-sm leading-7 text-[#c5d4ce]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Made for Your Business */}
      <section className="px-5 py-20 sm:px-8 lg:px-16 lg:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
          <div className="relative min-h-[360px] overflow-hidden rounded-sm bg-[#dce5df] p-8 sm:min-h-[450px] sm:p-12">
            <div className="absolute -right-16 -top-16 h-72 w-72 rounded-full border border-[#7fa99b]/50" />
            <div className="absolute -right-5 -top-5 h-52 w-52 rounded-full border border-[#7fa99b]/50" />
            <div className="absolute bottom-0 left-0 h-2/3 w-2/3 rounded-tr-[180px] bg-[#7fa99b]/25" />
            <div className="relative flex h-full min-h-[300px] flex-col justify-end">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#1f3d36]">
                Designed around your needs
              </p>
              <h3 className="mt-4 max-w-sm font-heading text-4xl font-semibold leading-tight text-[#1f3d36] sm:text-5xl">
                Every business has its own way of serving.
              </h3>
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#7fa99b]">
              Made for your business
            </p>
            <h2 className="mt-5 font-heading text-4xl font-semibold leading-tight sm:text-5xl">
              The right tableware makes all the difference.
            </h2>
            <p className="mt-6 leading-8 text-[#55666a]">
              Whether you run a luxury hotel, a neighbourhood café or a large
              catering operation, we help you find pieces that suit your
              cuisine, setting and budget.
            </p>
            <p className="mt-5 leading-8 text-[#55666a]">
              With options for custom designs, logo branding and bulk orders, we
              work to make sourcing tableware simpler for your business.
            </p>
            <a
              href="/contact"
              className="mt-9 inline-flex items-center gap-3 bg-[#1f3d36] px-7 py-4 text-sm font-semibold text-white transition hover:bg-[#315b4e]"
            >
              Discuss your requirements <span>↗</span>
            </a>
          </div>
        </div>
      </section>

      {/* People */}
      <section className="border-y border-[#cdd4d3] bg-white px-5 py-20 sm:px-8 lg:px-16 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#7fa99b]">
              The people behind our work
            </p>
            <h2 className="mt-5 font-heading text-4xl font-semibold leading-tight sm:text-5xl">
              Good relationships make great business.
            </h2>
          </div>

          <div>
            <p className="text-lg leading-8 text-[#55666a]">
              Guided by the experience of{" "}
              <strong className="text-[#1c2b2e]">Ankush Sethi</strong> and the
              fresh ideas of{" "}
              <strong className="text-[#1c2b2e]">Taru Sethi</strong>, our team
              combines practical industry knowledge with an eye for design.
            </p>
            <p className="mt-6 text-lg leading-8 text-[#55666a]">
              We believe lasting relationships are built on honest dealings,
              clear communication and keeping our promises. Every partnership
              deserves attention, respect and dependable service.
            </p>
          </div>
        </div>
      </section>

      {/* Mission and Vision */}
      <section className="px-5 py-20 sm:px-8 lg:px-16 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-2">
          <div className="bg-white p-8 sm:p-12">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#7fa99b]">
              Our mission
            </p>
            <h2 className="mt-6 font-heading text-3xl font-semibold">
              Serving with confidence.
            </h2>
            <p className="mt-5 leading-8 text-[#55666a]">
              To supply durable, attractive and good-value tableware that helps
              hospitality businesses serve every guest with confidence.
            </p>
          </div>

          <div className="bg-[#dce5df] p-8 sm:p-12">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#1f3d36]">
              Our vision
            </p>
            <h2 className="mt-6 font-heading text-3xl font-semibold text-[#1f3d36]">
              Building trust worldwide.
            </h2>
            <p className="mt-5 leading-8 text-[#3e5b51]">
              To be a trusted global partner to the hospitality industry, known
              for quality, reliability and lasting relationships.
            </p>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-white px-5 py-20 sm:px-8 lg:px-16 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#7fa99b]">
              The Tablecraft difference
            </p>
            <h2 className="mt-5 font-heading text-4xl font-semibold sm:text-5xl">
              Why choose us?
            </h2>
          </div>

          <div className="mt-14 grid gap-x-12 gap-y-10 sm:grid-cols-2">
            {reasons.map((item, index) => (
              <div key={item.title} className="border-t border-[#cdd4d3] pt-6">
                <span className="text-sm font-semibold text-[#7fa99b]">
                  0{index + 1}
                </span>
                <h3 className="mt-4 font-heading text-2xl font-semibold">
                  {item.title}
                </h3>
                <p className="mt-3 max-w-md leading-7 text-[#55666a]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="overflow-hidden bg-[#1f3d36] px-5 py-20 text-[#eef0ef] sm:px-8">
        {/* First half: Contact details */}
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-12 pb-14 lg:grid-cols-2 lg:items-center lg:gap-16 lg:pb-16">
            {/* Left content */}
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#a8c7ba]">
                Let&apos;s work together
              </p>

              <h2 className="mt-6 font-heading text-4xl font-semibold leading-tight sm:text-5xl lg:text-6xl">
                Let&apos;s set your table for success.
              </h2>

              <p className="mt-6 max-w-xl leading-7 text-[#c5d4ce]">
                Tell us what your business needs. We would be happy to help you
                explore the right tableware solutions.
              </p>

              <a
                href="/contact"
                className="mt-9 inline-flex items-center bg-[#eef0ef] px-8 py-4 text-sm font-semibold text-[#1f3d36] transition hover:bg-[#c8d9d0]"
              >
                Get in touch <span className="ml-3">↗</span>
              </a>
            </div>

            {/* Right content - Contact */}
            <div className="lg:border-l lg:border-white/20 lg:pl-12">
              <p className="mb-7 text-xs font-semibold uppercase tracking-[0.2em] text-[#a8c7ba]">
                Get in touch with us
              </p>

              <div className="space-y-7">
                <div>
                  <p className="mb-2 text-xs uppercase tracking-wider text-[#a8c7ba]">
                    Email address
                  </p>
                  <a
                    href="mailto:info@indiantableware.com"
                    className="break-all text-lg transition hover:text-white sm:text-xl"
                  >
                    info@indiantableware.com
                  </a>
                </div>

                <div>
                  <p className="mb-2 text-xs uppercase tracking-wider text-[#a8c7ba]">
                    Phone number
                  </p>
                  <a
                    href="tel:+919990941015"
                    className="text-lg transition hover:text-white sm:text-xl"
                  >
                    +91 99909 41015
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}

        {/* Second half: Carousel */}
        <div className="mx-auto max-w-6xl pt-10">
          <OurClients />
        </div>
      </section>
    </main>
  );
}
