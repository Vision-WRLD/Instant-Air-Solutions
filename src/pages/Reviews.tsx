import { Link } from "react-router-dom";
import { Star, Quote, ChevronRight } from "lucide-react";
import { Reveal, REVIEWS } from "../shared";

export default function Reviews() {
  return (
    <div>
      {/* ── Header ── */}
      <section className="pb-12 pt-20 sm:pb-16 sm:pt-24">
        <div className="mx-auto max-w-6xl px-6">
          <Reveal>
            <span className="text-[12px] font-semibold uppercase tracking-[0.15em] text-teal-600">Reviews</span>
          </Reveal>
          <Reveal delay={60}>
            <h1 className="t-display mt-3 text-zinc-900">
              Don't take our word for it.<br />
              <em className="not-italic text-teal-600">Take theirs.</em>
            </h1>
          </Reveal>
          <Reveal delay={120}>
            <div className="mt-8 flex items-center gap-4">
              <div className="flex gap-0.5">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star key={s} className="h-5 w-5 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <div>
                <span className="text-[15px] font-bold text-zinc-900">4.9 out of 5</span>
                <span className="text-[14px] text-zinc-400"> — based on 2,400+ Google reviews</span>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── Reviews Grid ── */}
      <section className="border-t border-zinc-200/60 bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {REVIEWS.map((r, i) => (
              <Reveal key={r.name} delay={i * 60}>
                <div className="flex h-full flex-col rounded-2xl border border-zinc-100 p-6 sm:p-7">
                  <div className="mb-3 flex gap-0.5">
                    {Array.from({ length: r.stars }).map((_, si) => (
                      <Star key={si} className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <Quote className="mb-2 h-4 w-4 text-zinc-200" />
                  <p className="flex-1 text-[14px] leading-relaxed text-zinc-500">
                    "{r.text}"
                  </p>
                  <div className="mt-5 flex items-center gap-3 border-t border-zinc-100 pt-4">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-zinc-100 text-[13px] font-bold text-zinc-500">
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

      {/* ── Summary ── */}
      <section className="border-t border-zinc-200/60 py-16">
        <div className="mx-auto max-w-6xl px-6">
          <Reveal>
            <div className="grid gap-4 sm:grid-cols-3">
              {[
                { num: "2,400+", label: "Google Reviews" },
                { num: "4.9", label: "Average Rating" },
                { num: "98%", label: "Would Recommend" },
              ].map((s) => (
                <div key={s.label} className="rounded-2xl border border-zinc-100 bg-[#fafaf9] p-6 text-center">
                  <div className="text-2xl font-bold text-zinc-900">{s.num}</div>
                  <div className="mt-1 text-[13px] text-zinc-400">{s.label}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="bg-zinc-900 py-20 sm:py-28">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <Reveal>
            <h2 className="t-section text-white">Ready to join the list?</h2>
            <p className="mt-4 text-zinc-400">Get a free estimate and experience the Instant Air Solution difference for yourself.</p>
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
