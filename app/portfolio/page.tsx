import type { Metadata } from "next";
import { PageHeader } from "@/components/effects/PageHeader";
import { Reveal } from "@/components/effects/Reveal";
import { CTASection } from "@/components/sections/CTASection";
import { ArrowUpRight, ExternalLink } from "lucide-react";

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "Selected work from Pi Brains — hospital websites, telemedicine platforms, HMS deployments, and more.",
};

const PROJECTS = [
  {
    title: "Westbrook Hospital — Marketing Site & Booking",
    category: "Hospital Website",
    tags: ["Next.js", "Healthcare", "Booking"],
    color: "from-blue-600 via-cyan-500 to-teal-400",
    metric: "+42% bookings",
    year: "2025",
  },
  {
    title: "CarePoint HMS — Multi-specialty Deployment",
    category: "Hospital Management",
    tags: ["PiHMS", "Multi-branch", "HL7"],
    color: "from-violet-600 via-indigo-500 to-blue-400",
    metric: "12 branches live",
    year: "2025",
  },
  {
    title: "Vita Health — Patient Mobile App",
    category: "Mobile App",
    tags: ["React Native", "iOS", "Android"],
    color: "from-pink-500 via-rose-500 to-orange-400",
    metric: "100k+ downloads",
    year: "2024",
  },
  {
    title: "PathLab+ — Lab Information System",
    category: "Custom Software",
    tags: ["LIS", "Automation", "Reports"],
    color: "from-amber-500 via-orange-500 to-red-400",
    metric: "8hr → 18min turnaround",
    year: "2024",
  },
  {
    title: "MediScan — Telemedicine Platform",
    category: "Telemedicine",
    tags: ["WebRTC", "HIPAA", "Rx"],
    color: "from-emerald-500 via-teal-500 to-cyan-400",
    metric: "3,200+ consults/mo",
    year: "2024",
  },
  {
    title: "PulseCare — Doctor Directory & Reviews",
    category: "Web Platform",
    tags: ["Next.js", "Search", "Reviews"],
    color: "from-brand-700 via-brand-500 to-teal-400",
    metric: "1.2M monthly users",
    year: "2023",
  },
];

const FILTERS = [
  "All",
  "Hospital Website",
  "Hospital Management",
  "Mobile App",
  "Custom Software",
  "Telemedicine",
  "Web Platform",
];

export default function PortfolioPage() {
  return (
    <>
      <PageHeader
        eyebrow="Selected work"
        title={
          <>
            A portfolio of{" "}
            <span className="text-gradient">healthcare impact</span>
          </>
        }
        description="A few of the projects we're proud of — each one shipped, measured, and used by real clinicians and patients every day."
      />

      {/* Filter pills */}
      <section className="pb-8">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-center gap-2">
            {FILTERS.map((f, i) => (
              <button
                key={f}
                className={`px-4 py-2 text-sm font-semibold rounded-full border transition-all ${
                  i === 0
                    ? "bg-gradient-brand text-white border-transparent shadow-soft"
                    : "bg-white text-ink-700 border-ink-200 hover:border-brand-300 hover:text-brand-700"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects grid */}
      <section className="relative py-8 sm:py-12 pb-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-6">
            {PROJECTS.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.05}>
                <article className="group relative rounded-3xl overflow-hidden border border-ink-200/60 bg-white hover:shadow-elevated transition-all">
                  {/* Visual */}
                  <div
                    className={`relative h-64 sm:h-72 bg-gradient-to-br ${p.color} overflow-hidden`}
                  >
                    <div className="absolute inset-0 bg-grid opacity-15" />
                    <div className="absolute -top-20 -right-20 w-64 h-64 bg-white/15 rounded-full blur-2xl" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="font-display text-7xl sm:text-8xl font-bold text-white/15 tracking-tighter select-none">
                        {p.year}
                      </div>
                    </div>
                    <div className="absolute top-4 left-4 px-2.5 py-1 rounded-md bg-white/15 backdrop-blur border border-white/20 text-xs font-semibold text-white">
                      {p.category}
                    </div>
                    <div className="absolute bottom-4 right-4 px-3 py-1.5 rounded-lg bg-white text-xs font-bold text-brand-900 shadow-soft">
                      {p.metric}
                    </div>
                  </div>

                  {/* Body */}
                  <div className="p-6">
                    <h3 className="font-display text-xl font-bold text-brand-950 group-hover:text-brand-700 transition-colors">
                      {p.title}
                    </h3>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {p.tags.map((t) => (
                        <span
                          key={t}
                          className="text-xs font-medium px-2.5 py-1 rounded-md bg-ink-100 text-ink-700"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                    <div className="mt-5 flex items-center justify-between">
                      <span className="text-xs text-ink-500">
                        Year {p.year}
                      </span>
                      <span className="inline-flex items-center gap-1 text-sm font-semibold text-brand-700 group-hover:gap-2 transition-all">
                        View case study
                        <ArrowUpRight className="w-4 h-4" />
                      </span>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
