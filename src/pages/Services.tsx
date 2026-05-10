import { Link } from "react-router-dom";
import { CheckCircle, ChevronRight } from "lucide-react";
import { Reveal, SERVICES } from "../shared";

const STEPS = [
  { num: "01", title: "You reach out", desc: "Call, text, or fill out our form. We respond within the hour during business hours — and 24/7 for emergencies." },
  { num: "02", title: "We show up", desc: "A certified technician arrives on time, takes a look, and gives you a straightforward quote. No surprises." },
  { num: "03", title: "We fix it right", desc: "We do the work, test everything thoroughly, clean up after ourselves, and make sure you're happy before we leave." },
];

export default function Services() {
  return (
    <div>
      <section className="pb-12 pt-20 sm:pb-16 sm:pt-24">
        <div className="mx-auto max-w-6xl px-6">
          <Reveal>
            <span className="text-[12px] font-semibold uppercase tracking-[0.15em] text-teal-600">Services</span>
          </Reveal>
          <Reveal delay={60}>
            <h1 className="t-display mt-3 text-zinc-900">Everything your home needs to stay comfortable.</h1>
          </Reveal>
          <Reveal delay={120}>
            <p className="t-large mt-5 max-w-2xl text-zinc-500">From emergency repairs to full system installations, we handle it all. Every service comes with transparent pricing, certified technicians, and our satisfaction guarantee.</p>
          </Reveal>
        </div>
      </section>

      <section className="pb-20 sm:pb-28">
        <div className="mx-auto max-w-6xl px-6">
          <div className="space-y-20">
            {SERVICES.map((s, i) => (
              <Reveal key={s.id} delay={60}>
                <div className={`grid items-center gap-8 lg:grid-cols-2 lg:gap-16 ${i % 2 === 1 ? "lg:[direction:rtl]" : ""}`}>
                  <Link to={`/services/${s.id}`} className={`group/img overflow-hidden rounded-2xl bg-zinc-100 ${i % 2 === 1 ? "lg:[direction:ltr]" : ""}`}>
                    <img src={s.image} alt={s.title} className="h-[280px] w-full object-cover transition-transform duration-500 group-hover/img:scale-[1.03] sm:h-[360px]" />
                  </Link>
                  <div className={i % 2 === 1 ? "lg:[direction:ltr]" : ""}>
                    <div className="mb-3 text-2xl">{s.icon}</div>
                    <h2 className="text-[24px] font-bold tracking-tight text-zinc-900 sm:text-[28px]">{s.title}</h2>
                    <p className="mt-4 text-[15px] leading-relaxed text-zinc-500">{s.long}</p>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {s.tags.map((t) => (
                        <span key={t} className="flex items-center gap-1.5 rounded-lg bg-zinc-50 px-3 py-1.5 text-[13px] font-medium text-zinc-500">
                          <CheckCircle className="h-3.5 w-3.5 text-teal-500" />{t}
                        </span>
                      ))}
                    </div>
                    <div className="mt-6 flex flex-wrap gap-4">
                      <Link to={`/services/${s.id}`} className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-teal-600 transition-colors hover:text-teal-700">
                        Learn more <ChevronRight className="h-4 w-4" />
                      </Link>
                      <Link to="/contact" className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-zinc-400 transition-colors hover:text-zinc-600">
                        Get a quote <ChevronRight className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-zinc-200/60 bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <Reveal>
            <span className="text-[12px] font-semibold uppercase tracking-[0.15em] text-teal-600">How it works</span>
            <h2 className="t-section mt-2 text-zinc-900">Three steps. That's it.</h2>
          </Reveal>
          <div className="mt-12 grid gap-4 sm:grid-cols-3">
            {STEPS.map((step, i) => (
              <Reveal key={step.num} delay={i * 80}>
                <div className="rounded-2xl border border-zinc-100 bg-[#fafaf9] p-8">
                  <div className="text-[13px] font-bold text-zinc-300">{step.num}</div>
                  <h3 className="mt-3 text-[18px] font-semibold text-zinc-900">{step.title}</h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-zinc-500">{step.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-zinc-200/60 py-20 sm:py-28">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <Reveal>
            <h2 className="t-section text-zinc-900">Not sure what you need?</h2>
            <p className="mt-4 text-zinc-500">That's totally fine. Give us a call or send us a message and we'll help you figure it out — no charge, no pressure.</p>
          </Reveal>
          <Reveal delay={60}>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link to="/contact" className="btn btn-dark">Get in Touch <ChevronRight className="h-4 w-4" /></Link>
              <a href="tel:6479954555" className="btn btn-outline">647-995-4555</a>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
