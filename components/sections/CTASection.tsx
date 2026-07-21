import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";

export function CTASection() {
  return (
    <section className="relative py-24 sm:py-32 overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative max-w-5xl mx-auto rounded-3xl bg-gradient-brand overflow-hidden p-10 sm:p-14 lg:p-20 text-center">
          {/* Decorative blobs */}
          <div className="absolute -top-20 -right-20 w-72 h-72 bg-white/10 rounded-full blur-3xl" />
          <div className="absolute -bottom-20 -left-20 w-72 h-72 bg-white/10 rounded-full blur-3xl" />
          <div className="absolute inset-0 bg-grid opacity-20" />

          <div className="relative">
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/15 backdrop-blur border border-white/20">
              <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
              <span className="text-xs font-semibold uppercase tracking-[0.15em] text-white">
                Ready to transform?
              </span>
            </span>

            <h2 className="mt-6 font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tight leading-tight">
              Let's build the future of{" "}
              <span className="italic">your healthcare</span> digital experience
            </h2>

            <p className="mt-6 text-lg text-white/85 max-w-2xl mx-auto leading-relaxed">
              Schedule a free 30-minute consultation. We'll audit your current
              setup and propose a tailored roadmap — no strings attached.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-white/90">
              {[
                "Free audit",
                "No commitment",
                "24h response",
              ].map((p) => (
                <div key={p} className="flex items-center gap-1.5">
                  <Check className="w-4 h-4 text-teal-200" />
                  {p}
                </div>
              ))}
            </div>

            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-2 bg-white text-brand-900 text-sm font-bold px-7 py-3.5 rounded-xl hover:scale-[1.03] transition-transform shadow-elevated"
              >
                Book Your Free Demo
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </Link>
              <Link
                href="/pricing"
                className="inline-flex items-center gap-2 bg-transparent text-white text-sm font-semibold px-7 py-3.5 rounded-xl border border-white/30 hover:bg-white/10 transition-colors"
              >
                See pricing
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
