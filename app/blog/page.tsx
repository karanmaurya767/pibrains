import type { Metadata } from "next";
import { PageHeader } from "@/components/effects/PageHeader";
import { Reveal } from "@/components/effects/Reveal";
import { CTASection } from "@/components/sections/CTASection";
import { ArrowRight, Clock, Calendar, Tag } from "lucide-react";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Healthcare tech insights, product updates and case studies from the Pi Brains team.",
};

const POSTS = [
  {
    title: "Why 80% of hospital software projects fail — and how to be in the 20%",
    excerpt:
      "After 120+ projects, we've learned the patterns. Here's our field-tested framework for delivering hospital tech that actually gets used.",
    category: "Insights",
    date: "Jul 12, 2026",
    readTime: "8 min",
    color: "from-blue-600 to-cyan-400",
    featured: true,
  },
  {
    title: "The compliance checklist every healthcare SaaS needs in 2026",
    excerpt:
      "HIPAA, GDPR, HL7, FHIR — a no-nonsense checklist for founders building healthcare software in 2026.",
    category: "Compliance",
    date: "Jun 28, 2026",
    readTime: "12 min",
    color: "from-violet-600 to-indigo-400",
  },
  {
    title: "Introducing PiHMS v2.0 — what changed and why",
    excerpt:
      "Our biggest release yet: redesigned UI, new IPD module, AI-assisted clinical notes. Here's the full breakdown.",
    category: "Product",
    date: "Jun 15, 2026",
    readTime: "6 min",
    color: "from-teal-500 to-emerald-400",
  },
  {
    title: "Telemedicine post-2025: what the data actually says",
    excerpt:
      "Three years after the boom, where is telemedicine really heading? A data-driven look at adoption, satisfaction and ROI.",
    category: "Research",
    date: "May 30, 2026",
    readTime: "10 min",
    color: "from-pink-500 to-rose-400",
  },
  {
    title: "Inside Westbrook Hospital's 8-week digital transformation",
    excerpt:
      "How a 200-bed hospital went from paper-heavy workflows to a fully digital patient journey in under two months.",
    category: "Case Study",
    date: "May 14, 2026",
    readTime: "7 min",
    color: "from-amber-500 to-orange-400",
  },
  {
    title: "AI in healthcare: where it actually helps (and where it doesn't)",
    excerpt:
      "An honest take from our engineering team on which AI use-cases deliver real value in hospitals — and which are still hype.",
    category: "Engineering",
    date: "Apr 22, 2026",
    readTime: "11 min",
    color: "from-brand-600 to-teal-400",
  },
];

const CATEGORIES = ["All", "Insights", "Compliance", "Product", "Case Study", "Engineering"];

export default function BlogPage() {
  return (
    <>
      <PageHeader
        eyebrow="Insights & Updates"
        title={
          <>
            The Pi Brains{" "}
            <span className="text-gradient">blog</span>
          </>
        }
        description="Healthcare technology, product updates, and the lessons we've learned building digital products for the people who save lives."
      />

      {/* Categories */}
      <section className="pb-8">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-center gap-2">
            {CATEGORIES.map((c, i) => (
              <button
                key={c}
                className={`px-4 py-2 text-sm font-semibold rounded-full border transition-all ${
                  i === 0
                    ? "bg-gradient-brand text-white border-transparent shadow-soft"
                    : "bg-white text-ink-700 border-ink-200 hover:border-brand-300 hover:text-brand-700"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured post */}
      <section className="py-8">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <Link
              href="#"
              className="group block rounded-3xl overflow-hidden bg-white border border-ink-200/60 hover:shadow-elevated transition-all"
            >
              <div className="grid lg:grid-cols-2">
                <div
                  className={`relative h-64 sm:h-80 lg:h-auto bg-gradient-to-br ${
                    POSTS[0].color
                  } overflow-hidden`}
                >
                  <div className="absolute inset-0 bg-grid opacity-15" />
                  <div className="absolute -top-20 -right-20 w-72 h-72 bg-white/15 rounded-full blur-3xl" />
                  <div className="absolute top-6 left-6 px-3 py-1.5 rounded-md bg-white/20 backdrop-blur border border-white/30 text-xs font-semibold text-white">
                    Featured
                  </div>
                  <div className="absolute bottom-6 left-6 right-6">
                    <div className="font-display text-6xl font-bold text-white/15 tracking-tighter">
                      01
                    </div>
                  </div>
                </div>
                <div className="p-8 sm:p-10 flex flex-col justify-center">
                  <div className="flex items-center gap-3 text-xs text-ink-500">
                    <span className="px-2.5 py-1 rounded-md bg-brand-50 text-brand-700 font-semibold">
                      {POSTS[0].category}
                    </span>
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      {POSTS[0].date}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {POSTS[0].readTime}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-2xl sm:text-3xl font-bold text-brand-950 group-hover:text-brand-700 transition-colors">
                    {POSTS[0].title}
                  </h3>
                  <p className="mt-3 text-ink-500 leading-relaxed">
                    {POSTS[0].excerpt}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 group-hover:gap-2 transition-all">
                    Read article
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </div>
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Posts grid */}
      <section className="py-12 sm:py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {POSTS.slice(1).map((p, i) => (
              <Reveal key={p.title} delay={i * 0.06}>
                <Link
                  href="#"
                  className="group block h-full bg-white rounded-2xl border border-ink-200/60 hover:border-brand-200 hover:shadow-elevated transition-all overflow-hidden"
                >
                  <div
                    className={`relative h-44 bg-gradient-to-br ${p.color} overflow-hidden`}
                  >
                    <div className="absolute inset-0 bg-grid opacity-15" />
                    <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/15 rounded-full blur-2xl" />
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-3 text-xs text-ink-500">
                      <span className="px-2.5 py-1 rounded-md bg-brand-50 text-brand-700 font-semibold">
                        {p.category}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {p.readTime}
                      </span>
                    </div>
                    <h3 className="mt-3 font-display text-lg font-bold text-brand-950 group-hover:text-brand-700 transition-colors leading-snug">
                      {p.title}
                    </h3>
                    <p className="mt-2 text-sm text-ink-500 leading-relaxed line-clamp-2">
                      {p.excerpt}
                    </p>
                    <div className="mt-4 flex items-center justify-between">
                      <span className="text-xs text-ink-500">{p.date}</span>
                      <ArrowRight className="w-4 h-4 text-brand-700 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-16 sm:py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto rounded-3xl bg-gradient-soft border border-brand-100 p-8 sm:p-12 text-center">
            <Tag className="w-7 h-7 text-brand-700 mx-auto" />
            <h2 className="mt-4 font-display text-2xl sm:text-3xl font-bold text-brand-950">
              The Pi Brains Dispatch
            </h2>
            <p className="mt-3 text-ink-500 max-w-md mx-auto">
              One concise email a month. Healthcare tech insights, no fluff. Unsubscribe anytime.
            </p>
            <form className="mt-6 flex flex-col sm:flex-row gap-2 max-w-md mx-auto">
              <input
                type="email"
                placeholder="you@hospital.com"
                className="flex-1 px-4 py-3 rounded-xl bg-white border border-ink-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-300"
              />
              <button
                type="button"
                className="bg-gradient-brand text-white text-sm font-semibold px-5 py-3 rounded-xl shadow-soft hover:shadow-elevated transition-all"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
