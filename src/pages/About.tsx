import { Link } from "react-router-dom";
import { ChevronRight, Clock, Shield, Award } from "lucide-react";
import { Reveal, useCounter, WHY_ITEMS } from "../shared";
import { useEffect, useRef, useState } from "react";

function Stat({ value, suffix, label }: { value: number; suffix: string; label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); obs.unobserve(el); } },
      { threshold: 0.3 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  const count = useCounter(value, 1800, visible);
  return (
    <div ref={ref} className="text-center">
      <div className="text-2xl font-bold tabular-nums text-zinc-900 sm:text-3xl">{count}{suffix}</div>
      <div className="mt-1 text-[13px] text-zinc-400">{label}</div>
    </div>
  );
}

const VALUES = [
  {
    title: "We show up",
    text: "On time, every time. If we say we'll be there at 2pm, we're there at 2pm. And if we're running late (rare), we call ahead.",
  },
  {
    title: "We're honest",
    text: "No scare tactics. No unnecessary upsells. If a $200 repair fixes the problem, we won't try to sell you a $5,000 replacement.",
  },
  {
    title: "We do it right",
    text: "Every technician is NATE-certified. Every job is done to code. We don't cut corners, and we don't leave a mess.",
  },
  {
    title: "We follow up",
    text: "After every install or major repair, we check in. If something isn't right, we come back and make it right — no charge.",
  },
];

export default function About() {
  return (
    <div>
      {/* ── Header ── */}
      <section className="pb-16 pt-20 sm:pb-24 sm:pt-28">
        <div className="mx-auto max-w-6xl px-6">
          <div className="max-w-3xl">
            <Reveal>
              <span className="text-[12px] font-semibold uppercase tracking-[0.15em] text-teal-600">About</span>
            </Reveal>
            <Reveal delay={60}>
              <h1 className="t-display mt-3 text-zinc-900">
                Not a corporation.<br />Not a franchise.<br />
                <em className="not-italic text-teal-600">Just good people.</em>
              </h1>
            </Reveal>
            <Reveal delay={120}>
              <p className="t-large mt-6 text-zinc-500">
                We started Instant Air Solution because we were tired of how other HVAC companies treated people — missed appointments, confusing invoices, pushy sales tactics. We thought there had to be a better way.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── Stats ── */}
      <section className="border-t border-zinc-200/60 bg-white py-14">
        <div className="mx-auto grid max-w-4xl grid-cols-2 px-6 sm:grid-cols-4 sm:divide-x sm:divide-zinc-200">
          <Stat value={25} suffix="+" label="Years in Business" />
          <Stat value={15} suffix="K+" label="Homes Served" />
          <Stat value={2400} suffix="+" label="Five-Star Reviews" />
          <Stat value={99} suffix="%" label="Satisfaction Rate" />
        </div>
      </section>

      {/* ── Story ── */}
      <section className="border-t border-zinc-200/60 py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid gap-16 lg:grid-cols-2">
            <div>
              <Reveal>
                <h2 className="t-section text-zinc-900">25 years and counting.</h2>
              </Reveal>
              <Reveal delay={60}>
                <p className="mt-6 text-[16px] leading-relaxed text-zinc-500">
                  What started as a one-person operation has grown into the metro area's most trusted HVAC company. But we haven't forgotten where we came from.
                </p>
              </Reveal>
              <Reveal delay={120}>
                <p className="mt-4 text-[16px] leading-relaxed text-zinc-500">
                  We're still family-owned. We still answer the phone ourselves. And we still believe that treating people well is the best business strategy there is.
                </p>
              </Reveal>
              <Reveal delay={180}>
                <p className="mt-4 text-[16px] leading-relaxed text-zinc-500">
                  Every technician on our team is NATE-certified, background-checked, and shares the same philosophy: do quality work, charge a fair price, and treat every home like it's your own.
                </p>
              </Reveal>
            </div>

            <Reveal delay={100}>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="rounded-2xl bg-zinc-900 p-6 text-white">
                    <Clock className="mb-3 h-5 w-5 text-zinc-400" />
                    <div className="text-3xl font-bold">24/7</div>
                    <div className="mt-1 text-[13px] text-zinc-400">Emergency service, every day of the year</div>
                  </div>
                  <div className="rounded-2xl bg-zinc-900 p-6 text-white">
                    <Award className="mb-3 h-5 w-5 text-zinc-400" />
                    <div className="text-3xl font-bold">NATE</div>
                    <div className="mt-1 text-[13px] text-zinc-400">Certified technicians across all systems</div>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="rounded-2xl border border-zinc-200/60 bg-[#fafaf9] p-6">
                    <Shield className="mb-3 h-5 w-5 text-teal-600" />
                    <div className="text-3xl font-bold text-zinc-900">100%</div>
                    <div className="mt-1 text-[13px] text-zinc-400">Licensed, bonded & insured</div>
                  </div>
                  <div className="rounded-2xl border border-zinc-200/60 bg-[#fafaf9] p-6">
                    <div className="mb-3 text-3xl">🏠</div>
                    <div className="text-3xl font-bold text-zinc-900">15K+</div>
                    <div className="mt-1 text-[13px] text-zinc-400">Homes served since 1999</div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── Values ── */}
      <section className="border-t border-zinc-200/60 bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <Reveal>
            <span className="text-[12px] font-semibold uppercase tracking-[0.15em] text-teal-600">Our values</span>
            <h2 className="t-section mt-2 text-zinc-900">What we believe in.</h2>
          </Reveal>

          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            {VALUES.map((v, i) => (
              <Reveal key={v.title} delay={i * 60}>
                <div className="rounded-2xl border border-zinc-100 p-7">
                  <div className="text-[15px] font-semibold text-zinc-900">{v.title}</div>
                  <p className="mt-2 text-[14px] leading-relaxed text-zinc-500">{v.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Why Choose Us ── */}
      <section className="border-t border-zinc-200/60 py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <Reveal>
            <span className="text-[12px] font-semibold uppercase tracking-[0.15em] text-teal-600">Why us</span>
            <h2 className="t-section mt-2 text-zinc-900">What makes us different.</h2>
            <p className="mt-4 max-w-lg text-[15px] text-zinc-400">We don't need to be the biggest. We just want to be the company you actually want to call back.</p>
          </Reveal>

          <div className="mt-12 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
            {WHY_ITEMS.map((w, i) => (
              <Reveal key={w.label} delay={i * 50}>
                <div className="flex items-start gap-3 rounded-xl border border-zinc-100 p-5">
                  <div className="text-xl">{w.emoji}</div>
                  <div>
                    <div className="text-[14px] font-semibold text-zinc-800">{w.label}</div>
                    <div className="text-[13px] text-zinc-400">{w.note}</div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="bg-zinc-900 py-20 sm:py-28">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <Reveal>
            <h2 className="t-section text-white">Ready to work with us?</h2>
            <p className="mt-4 text-[15px] text-zinc-400">Get a free estimate and see why 15,000+ homeowners trust Instant Air Solution.</p>
          </Reveal>
          <Reveal delay={60}>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link to="/contact" className="btn !rounded-xl bg-white !text-zinc-900 hover:!bg-zinc-100">
                Get Your Free Estimate <ChevronRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
