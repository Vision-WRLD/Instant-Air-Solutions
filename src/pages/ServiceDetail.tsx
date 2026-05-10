import { useParams, Link } from "react-router-dom";
import { ChevronRight, CheckCircle, Phone } from "lucide-react";
import { Reveal, SERVICES } from "../shared";
import { useState } from "react";

export default function ServiceDetail() {
  const { id } = useParams<{ id: string }>();
  const service = SERVICES.find((s) => s.id === id);

  if (!service) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-zinc-900">Service not found</h1>
          <Link to="/services" className="mt-4 inline-flex items-center gap-1 text-teal-600 hover:text-teal-700">
            ← Back to all services
          </Link>
        </div>
      </div>
    );
  }

  const otherServices = SERVICES.filter((s) => s.id !== id);

  return (
    <div>
      {/* ── Breadcrumb ── */}
      <div className="border-b border-zinc-200/60 bg-white">
        <div className="mx-auto flex max-w-6xl items-center gap-2 px-6 py-3 text-[13px] text-zinc-400">
          <Link to="/" className="transition-colors hover:text-zinc-600">Home</Link>
          <ChevronRight className="h-3 w-3" />
          <Link to="/services" className="transition-colors hover:text-zinc-600">Services</Link>
          <ChevronRight className="h-3 w-3" />
          <span className="text-zinc-700">{service.title}</span>
        </div>
      </div>

      {/* ── Hero ── */}
      <section className="pb-12 pt-16 sm:pb-20 sm:pt-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <div>
              <Reveal>
                <div className="mb-4 text-3xl">{service.icon}</div>
                <span className="text-[12px] font-semibold uppercase tracking-[0.15em] text-teal-600">Service</span>
              </Reveal>
              <Reveal delay={60}>
                <h1 className="t-display mt-2 text-zinc-900">{service.title}</h1>
              </Reveal>
              <Reveal delay={120}>
                <p className="t-large mt-6 text-zinc-500">{service.intro}</p>
              </Reveal>
              <Reveal delay={180}>
                <div className="mt-8 flex flex-wrap gap-2">
                  {service.tags.map((t) => (
                    <span key={t} className="flex items-center gap-1.5 rounded-lg bg-zinc-50 px-3 py-1.5 text-[13px] font-medium text-zinc-500">
                      <CheckCircle className="h-3.5 w-3.5 text-teal-500" />
                      {t}
                    </span>
                  ))}
                </div>
              </Reveal>
              <Reveal delay={240}>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Link to="/contact" className="btn btn-dark">
                    Get a Free Quote
                    <ChevronRight className="h-4 w-4" />
                  </Link>
                  <a href="tel:6479954555" className="btn btn-outline">
                    <Phone className="h-4 w-4" />
                    647-995-4555
                  </a>
                </div>
              </Reveal>
            </div>
            <Reveal delay={100}>
              <div className="overflow-hidden rounded-2xl bg-zinc-100">
                <img
                  src={service.image}
                  alt={service.title}
                  className="h-[300px] w-full object-cover sm:h-[400px]"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── Features ── */}
      <section className="border-t border-zinc-200/60 bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <Reveal>
            <span className="text-[12px] font-semibold uppercase tracking-[0.15em] text-teal-600">What's included</span>
            <h2 className="t-section mt-2 text-zinc-900">Full service details.</h2>
          </Reveal>

          <div className="mt-12 space-y-0 divide-y divide-zinc-100">
            {service.features.map((f, i) => (
              <Reveal key={f.title} delay={i * 60}>
                <div className="flex gap-5 py-8 first:pt-0 last:pb-0">
                  <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-teal-50 text-[13px] font-bold text-teal-600">
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <div>
                    <h3 className="text-[16px] font-semibold text-zinc-900">{f.title}</h3>
                    <p className="mt-2 text-[14px] leading-relaxed text-zinc-500">{f.desc}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="border-t border-zinc-200/60 py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <Reveal>
                <span className="text-[12px] font-semibold uppercase tracking-[0.15em] text-teal-600">FAQ</span>
                <h2 className="t-section mt-2 text-zinc-900">Common questions.</h2>
              </Reveal>
              <Reveal delay={60}>
                <p className="mt-4 text-zinc-500">Can't find what you're looking for? Give us a call or send us a message — we're happy to help.</p>
              </Reveal>
              <Reveal delay={120}>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link to="/contact" className="btn btn-dark">
                    Ask a Question
                    <ChevronRight className="h-4 w-4" />
                  </Link>
                  <a href="tel:6479954555" className="btn btn-outline">
                    <Phone className="h-4 w-4" />
                    Call Us
                  </a>
                </div>
              </Reveal>
            </div>

            <div className="space-y-0 divide-y divide-zinc-100">
              {service.faq.map((faq, i) => (
                <FAQItem key={i} q={faq.q} a={faq.a} defaultOpen={i === 0} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Other Services ── */}
      <section className="border-t border-zinc-200/60 bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <Reveal>
            <span className="text-[12px] font-semibold uppercase tracking-[0.15em] text-teal-600">More services</span>
            <h2 className="t-section mt-2 text-zinc-900">What else can we help with?</h2>
          </Reveal>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {otherServices.map((s, i) => (
              <Reveal key={s.id} delay={i * 60}>
                <Link
                  to={`/services/${s.id}`}
                  className="group flex items-start gap-3 rounded-xl border border-zinc-100 p-5 transition-all hover:border-zinc-200 hover:shadow-lg hover:shadow-zinc-100"
                >
                  <div className="text-xl">{s.icon}</div>
                  <div>
                    <div className="text-[14px] font-semibold text-zinc-900 transition-colors group-hover:text-teal-600">{s.title}</div>
                    <div className="mt-1 text-[13px] leading-relaxed text-zinc-400">{s.short}</div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="bg-zinc-900 py-20 sm:py-28">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <Reveal>
            <h2 className="t-section text-white">
              Ready to get started with {service.title.toLowerCase()}?
            </h2>
            <p className="mt-4 text-zinc-400">Free estimates. No obligation. We'll take a look and give you honest recommendations.</p>
          </Reveal>
          <Reveal delay={60}>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link to="/contact" className="btn !rounded-xl bg-white !text-zinc-900 hover:!bg-zinc-100">
                Get Your Free Estimate <ChevronRight className="h-4 w-4" />
              </Link>
              <a href="tel:6479954555" className="flex items-center gap-2 text-[14px] font-semibold text-zinc-400 hover:text-white">
                <Phone className="h-4 w-4" /> 647-995-4555
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}

/* ─── FAQ Accordion ─── */
function FAQItem({ q, a, defaultOpen = false }: { q: string; a: string; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="py-5 first:pt-0 last:pb-0">
      <button
        onClick={() => setOpen(!open)}
        className="flex w-full items-start justify-between gap-4 text-left"
      >
        <span className="text-[15px] font-semibold text-zinc-900">{q}</span>
        <span className={`mt-1 flex-shrink-0 text-zinc-400 transition-transform duration-200 ${open ? "rotate-45" : ""}`}>
          +
        </span>
      </button>
      <div
        className={`overflow-hidden transition-all duration-300 ${open ? "mt-3 max-h-96 opacity-100" : "mt-0 max-h-0 opacity-0"}`}
      >
        <p className="text-[14px] leading-relaxed text-zinc-500">{a}</p>
      </div>
    </div>
  );
}
