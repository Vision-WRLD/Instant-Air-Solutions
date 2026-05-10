import { useState } from "react";
import { Phone, Mail, MapPin, Clock, CheckCircle, ArrowUpRight } from "lucide-react";
import { Reveal } from "../shared";

export default function Contact() {
  const [sent, setSent] = useState(false);
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 5000);
  };

  return (
    <div>
      {/* ── Header ── */}
      <section className="pb-12 pt-20 sm:pb-16 sm:pt-24">
        <div className="mx-auto max-w-6xl px-6">
          <Reveal>
            <span className="text-[12px] font-semibold uppercase tracking-[0.15em] text-teal-600">Contact</span>
          </Reveal>
          <Reveal delay={60}>
            <h1 className="t-display mt-3 text-zinc-900">Let's talk.</h1>
          </Reveal>
          <Reveal delay={120}>
            <p className="t-large mt-5 max-w-xl text-zinc-500">
              Whether your AC just quit, your furnace is making a weird noise, or you just want a second opinion — we're here. No judgment, no pressure.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ── Form + Info ── */}
      <section className="border-t border-zinc-200/60 bg-white pb-20 sm:pb-28">
        <div className="mx-auto max-w-6xl px-6 pt-16">
          <div className="grid gap-12 lg:grid-cols-5">
            {/* Info column */}
            <div className="space-y-8 lg:col-span-2">
              <Reveal>
                <h2 className="text-[20px] font-semibold text-zinc-900">Get in touch</h2>
              </Reveal>

              <div className="space-y-5">
                {[
                  { icon: Phone, label: "Call or text", value: "647-995-4555", sub: "Available 24/7" },
                  { icon: Mail, label: "Email", value: "info@instantairsolution.ca", sub: "Response in under 2hrs" },
                  { icon: MapPin, label: "Office", value: "164 Walton Dr, Aurora, ON", sub: "L4G 3R8" },
                  { icon: Clock, label: "Hours", value: "Mon–Sat: 7AM–9PM", sub: "Emergency: 24/7/365" },
                ].map((c, i) => (
                  <Reveal key={c.label} delay={60 + i * 40}>
                    <div className="flex items-start gap-3.5">
                      <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-zinc-50 text-teal-600 ring-1 ring-zinc-200/60">
                        <c.icon className="h-4 w-4" />
                      </div>
                      <div>
                        <div className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400">{c.label}</div>
                        <div className="text-[14px] font-semibold text-zinc-800">{c.value}</div>
                        <div className="text-[13px] text-zinc-400">{c.sub}</div>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>

            {/* Form column */}
            <Reveal delay={80} className="lg:col-span-3">
              <form
                onSubmit={handleSubmit}
                className="rounded-2xl border border-zinc-100 bg-[#fafaf9] p-7 sm:p-9"
              >
                <h3 className="text-[18px] font-semibold text-zinc-900">Get a free estimate</h3>
                <p className="mt-1 text-[14px] text-zinc-400">No spam. No obligation. Just honest advice.</p>

                <div className="mt-7 space-y-3">
                  <div className="grid gap-3 sm:grid-cols-2">
                    <input required type="text" placeholder="First name" className="field" />
                    <input required type="text" placeholder="Last name" className="field" />
                  </div>
                  <input required type="email" placeholder="Email address" className="field" />
                  <input required type="tel" placeholder="Phone number" className="field" />
                  <select className="field" defaultValue="">
                    <option value="" disabled>What do you need help with?</option>
                    <option>AC not working</option>
                    <option>Heating issue</option>
                    <option>New system installation</option>
                    <option>Maintenance / tune-up</option>
                    <option>Indoor air quality</option>
                    <option>Smart thermostat</option>
                    <option>Something else</option>
                  </select>
                  <textarea rows={3} placeholder="What's going on? (optional)" className="field resize-none" />

                  <button type="submit" className="btn btn-dark mt-2 w-full">
                    {sent ? (
                      <span className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4" /> We'll be in touch soon
                      </span>
                    ) : (
                      <span className="flex items-center gap-2">
                        Send Request <ArrowUpRight className="h-4 w-4" />
                      </span>
                    )}
                  </button>

                  <p className="text-center text-[12px] text-zinc-300">
                    We respect your privacy. Never spam, never share.
                  </p>
                </div>
              </form>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
