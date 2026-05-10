import { Link } from "react-router-dom";
import {
  Phone,
  ChevronRight,
  Star,
  ArrowUpRight,
} from "lucide-react";
import { Reveal, useCounter, SERVICES, REVIEWS, ParallaxImg } from "../shared";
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
    <div ref={ref} className={visible ? "stat-enter" : ""}>
      <div className="text-3xl font-bold tabular-nums text-white sm:text-4xl">
        {count}{suffix}
      </div>
      <div className="mt-1.5 text-[13px] font-medium text-zinc-400">{label}</div>
    </div>
  );
}

const STEPS = [
  { num: "01", title: "Reach out", desc: "Call, text, or fill out a form. We respond fast." },
  { num: "02", title: "We show up", desc: "On time. Diagnose the issue. Give you a clear quote." },
  { num: "03", title: "Problem solved", desc: "We fix it right, test everything, and clean up." },
];

const MARQUEE_ITEMS = [
  "★ 24/7 Emergency Service",
  "★ Free Estimates",
  "★ Same-Day Repairs",
  "★ Licensed & Insured",
  "★ NATE Certified",
  "★ 4.9★ Google Rating",
  "★ Family-Owned",
  "★ No Hidden Fees",
  "★ 25+ Years Experience",
  "★ 15,000+ Homes Served",
  "★ Aurora & York Region",
  "★ Satisfaction Guaranteed",
];

export default function Home() {
  const top3 = SERVICES.slice(0, 3);
  const bottom2 = SERVICES.slice(3);

  return (
    <div>
      {/* ═══════════════════════════════════════════
          HERO
          ═══════════════════════════════════════════ */}
      <section className="relative flex min-h-[92vh] items-end pb-16 sm:min-h-[88vh] sm:items-center sm:pb-0">
        <div className="absolute inset-0">
          <ParallaxImg src="/images/hero-home.jpg" alt="" speed={0.08} className="h-full w-full" />
          <div className="hero-gradient absolute inset-0" />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-6xl px-6">
          <div className="max-w-2xl py-16 sm:py-24">
            <Reveal direction="down">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 backdrop-blur-sm">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-teal-400 opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-teal-400" />
                </span>
                <span className="text-[12px] font-semibold text-white/80">24/7 Emergency Service — Aurora & York Region</span>
              </div>
            </Reveal>

            <div className="overflow-hidden">
              <Reveal delay={80}>
                <h1 className="text-[clamp(2.2rem,5.5vw,4.2rem)] leading-[1.05] font-bold tracking-[-0.04em] text-white">
                  Heating & cooling
                </h1>
              </Reveal>
              <Reveal delay={200}>
                <h1 className="text-[clamp(2.2rem,5.5vw,4.2rem)] leading-[1.05] font-bold tracking-[-0.04em] text-white">
                  done <em className="not-italic text-teal-400">right</em> — for a change.
                </h1>
              </Reveal>
            </div>

            <Reveal delay={320} direction="left">
              <p className="mt-6 max-w-md text-[17px] leading-relaxed text-white/55">
                Instant Air Solution is the HVAC company that shows up on time, tells you the truth, and charges a fair price.
              </p>
            </Reveal>

            <Reveal delay={440} direction="scale">
              <div className="mt-8 flex flex-wrap gap-3">
                <Link to="/contact" className="btn btn-teal !px-7 !py-3.5 !text-[15px] !font-bold !rounded-xl">
                  Get a Free Estimate
                  <ChevronRight className="h-4 w-4" />
                </Link>
                <a href="tel:6479954555" className="btn !rounded-xl border border-white/15 bg-white/5 !text-white/80 backdrop-blur-sm hover:bg-white/10 hover:!text-white">
                  <Phone className="h-4 w-4" />
                  647-995-4555
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          MARQUEE TRUST STRIP
          ═══════════════════════════════════════════ */}
      <section className="border-b border-zinc-200/60 bg-white py-4">
        <div className="marquee-container">
          <div className="marquee-track">
            {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((t, i) => (
              <span key={i} className="whitespace-nowrap px-6 text-[13px] font-semibold text-zinc-300">
                {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          SERVICES
          ═══════════════════════════════════════════ */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <div className="flex items-end justify-between gap-4">
            <Reveal direction="right">
              <span className="text-[12px] font-semibold uppercase tracking-[0.15em] text-teal-600">Services</span>
              <h2 className="t-section mt-2 text-zinc-900">Everything your home needs.</h2>
            </Reveal>
            <Link to="/services" className="hidden items-center gap-1 text-[14px] font-semibold text-zinc-400 transition-colors hover:text-teal-600 sm:flex">
              All services <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>

          <div className="mt-12 grid gap-4 lg:grid-cols-3">
            {top3.map((s, i) => (
              <Reveal key={s.id} delay={i * 100} direction={i === 0 ? "right" : i === 2 ? "left" : "up"}>
                <Link
                  to={`/services/${s.id}`}
                  className="group relative block overflow-hidden rounded-2xl bg-zinc-900 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl"
                >
                  <div className="aspect-[4/3] overflow-hidden">
                    <img
                      src={s.image}
                      alt={s.title}
                      className="h-full w-full object-cover opacity-70 transition-all duration-700 group-hover:scale-110 group-hover:opacity-40"
                      loading="lazy"
                    />
                  </div>
                  <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/80 via-black/30 to-transparent p-6">
                    <div className="translate-y-2 transition-transform duration-300 group-hover:translate-y-0">
                      <div className="text-2xl">{s.icon}</div>
                      <h3 className="mt-2 text-[20px] font-bold text-white">{s.title}</h3>
                      <p className="mt-1 text-[14px] leading-relaxed text-white/60 line-clamp-2">{s.short}</p>
                      <div className="mt-3 flex items-center gap-1 text-[13px] font-semibold text-teal-400 transition-colors group-hover:text-teal-300">
                        Learn more <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </div>
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>

          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {bottom2.map((s, i) => (
              <Reveal key={s.id} delay={300 + i * 100} direction={i === 0 ? "right" : "left"}>
                <Link
                  to={`/services/${s.id}`}
                  className="group relative block overflow-hidden rounded-2xl bg-zinc-900 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl"
                >
                  <div className="aspect-[2/1] overflow-hidden sm:aspect-[3/1]">
                    <img
                      src={s.image}
                      alt={s.title}
                      className="h-full w-full object-cover opacity-70 transition-all duration-700 group-hover:scale-110 group-hover:opacity-40"
                      loading="lazy"
                    />
                  </div>
                  <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/80 via-black/30 to-transparent p-6">
                    <div className="flex items-end justify-between gap-4">
                      <div>
                        <div className="text-2xl">{s.icon}</div>
                        <h3 className="mt-2 text-[20px] font-bold text-white">{s.title}</h3>
                        <p className="mt-1 max-w-sm text-[14px] leading-relaxed text-white/60">{s.short}</p>
                      </div>
                      <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white transition-all duration-300 group-hover:border-teal-400/50 group-hover:bg-teal-400/20 group-hover:text-teal-400 group-hover:rotate-45">
                        <ArrowUpRight className="h-4 w-4" />
                      </div>
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>

          <div className="mt-6 text-center sm:hidden">
            <Link to="/services" className="btn btn-outline">View All Services</Link>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          HOW IT WORKS
          ═══════════════════════════════════════════ */}
      <section className="border-t border-zinc-200/60 bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <Reveal>
            <span className="text-[12px] font-semibold uppercase tracking-[0.15em] text-teal-600">How it works</span>
            <h2 className="t-section mt-2 text-zinc-900">Simple. Transparent. Done.</h2>
          </Reveal>

          <div className="mt-12 grid gap-0 divide-x divide-zinc-100 sm:grid-cols-3 sm:divide-y-0">
            {STEPS.map((step, i) => (
              <Reveal key={step.num} delay={i * 120} direction="scale">
                <div className="relative px-0 py-8 first:pl-0 last:pr-0 sm:px-8 sm:first:pl-0 sm:last:pr-0">
                  <div className="text-[12px] font-bold tracking-wider text-teal-500/60">{step.num}</div>
                  <h3 className="mt-3 text-[20px] font-bold text-zinc-900">{step.title}</h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-zinc-500">{step.desc}</p>
                  {i < STEPS.length - 1 && (
                    <div className="absolute top-10 -right-0 hidden sm:block">
                      <ChevronRight className="h-5 w-5 text-zinc-200" />
                    </div>
                  )}
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={300}>
            <div className="mt-10 flex flex-wrap gap-3">
              <Link to="/contact" className="btn btn-dark">
                Get Started <ChevronRight className="h-4 w-4" />
              </Link>
              <Link to="/services" className="btn btn-outline">
                Explore Services
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          STATS
          ═══════════════════════════════════════════ */}
      <section className="bg-zinc-900 py-16 sm:py-20">
        <div className="mx-auto grid max-w-5xl grid-cols-2 gap-10 px-6 sm:grid-cols-4 sm:gap-0 sm:divide-x sm:divide-zinc-800">
          <Stat value={25} suffix="+" label="Years Experience" />
          <Stat value={15} suffix="K+" label="Homes Served" />
          <Stat value={60} suffix="min" label="Avg. Response" />
          <Stat value={99} suffix="%" label="Satisfaction" />
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          REVIEWS
          ═══════════════════════════════════════════ */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <div className="flex items-end justify-between gap-4">
            <Reveal direction="right">
              <span className="text-[12px] font-semibold uppercase tracking-[0.15em] text-teal-600">Reviews</span>
              <h2 className="t-section mt-2 text-zinc-900">Don't take our word for it.</h2>
            </Reveal>
            <Link to="/reviews" className="hidden items-center gap-1 text-[14px] font-semibold text-zinc-400 transition-colors hover:text-teal-600 sm:flex">
              All reviews <ChevronRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {REVIEWS.slice(0, 3).map((r, i) => (
              <Reveal key={r.name} delay={i * 100} direction="up">
                <div className="card-hover group flex h-full flex-col rounded-2xl border border-zinc-100 bg-white p-7">
                  <div className="flex gap-0.5">
                    {Array.from({ length: r.stars }).map((_, si) => (
                      <Star key={si} className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <p className="mt-4 flex-1 text-[14px] leading-relaxed text-zinc-500 group-hover:text-zinc-600 transition-colors">
                    "{r.text}"
                  </p>
                  <div className="mt-5 flex items-center gap-3 border-t border-zinc-100 pt-4">
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-zinc-100 text-[13px] font-bold text-zinc-500">
                      {r.name[0]}
                    </div>
                    <div>
                      <div className="text-[13px] font-semibold text-zinc-700">{r.name}</div>
                      <div className="text-[12px] text-zinc-400">{r.role}</div>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          CTA
          ═══════════════════════════════════════════ */}
      <section className="bg-zinc-900">
        <div className="mx-auto max-w-6xl px-6 py-20 sm:py-28">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <Reveal direction="right">
                <h2 className="t-section text-white">
                  Ready to be
                  <br />
                  <em className="not-italic text-teal-400">comfortable</em> again?
                </h2>
              </Reveal>
              <Reveal delay={80} direction="left">
                <p className="mt-5 max-w-md text-[16px] leading-relaxed text-zinc-400">
                  Get a free, no-obligation estimate. We'll look at your system, tell you what we'd recommend, and leave the ball in your court. No pressure — ever.
                </p>
              </Reveal>
              <Reveal delay={160} direction="scale">
                <div className="mt-8 flex flex-wrap gap-3">
                  <Link to="/contact" className="btn !rounded-xl bg-white !text-zinc-900 hover:!bg-zinc-100">
                    Get Your Free Estimate
                    <ChevronRight className="h-4 w-4" />
                  </Link>
                  <a href="tel:6479954555" className="btn !rounded-xl border border-white/15 bg-white/5 !text-white/70 hover:bg-white/10 hover:!text-white">
                    <Phone className="h-4 w-4" />
                    647-995-4555
                  </a>
                </div>
              </Reveal>
            </div>

            <Reveal delay={200} direction="left">
              <div className="grid grid-cols-2 gap-3">
                {SERVICES.slice(0, 4).map((s, i) => (
                  <Link
                    key={s.id}
                    to={`/services/${s.id}`}
                    className="group flex items-center gap-3 rounded-xl border border-zinc-700/50 bg-zinc-800/50 p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-teal-500/30 hover:bg-zinc-800"
                    style={{ transitionDelay: `${i * 50}ms` }}
                  >
                    <div className="text-lg">{s.icon}</div>
                    <div className="text-[13px] font-semibold text-zinc-300 transition-colors group-hover:text-white">{s.title}</div>
                  </Link>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
