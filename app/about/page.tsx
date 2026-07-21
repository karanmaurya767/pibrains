import type { Metadata } from "next";
import { PageHeader } from "@/components/effects/PageHeader";
import { SectionHeading } from "@/components/effects/SectionHeading";
import { Reveal } from "@/components/effects/Reveal";
import { CTASection } from "@/components/sections/CTASection";
import { Heart, Target, Compass, Sparkles, Users, Award } from "lucide-react";

export const metadata: Metadata = {
  title: "About",
  description:
    "Meet Pi Brains — a team of engineers, designers and healthcare specialists building the digital future of patient care.",
};

const VALUES = [
  {
    icon: Heart,
    title: "Patient-first",
    desc: "Every line of code we write ultimately serves a patient. That's the lens we use for every decision.",
  },
  {
    icon: Target,
    title: "Outcome-driven",
    desc: "We measure success in reduced admin time, happier clinicians, and better patient outcomes.",
  },
  {
    icon: Compass,
    title: "Compliance-native",
    desc: "HIPAA, GDPR, HL7 and FHIR aren't features we bolt on — they're foundations we build on.",
  },
  {
    icon: Sparkles,
    title: "Modern by default",
    desc: "AI, cloud, and modern frameworks — we ship the future so our clients can lead their markets.",
  },
];

const TEAM = [
  { name: "Aditya Verma", role: "Founder & CEO", initials: "AV" },
  { name: "Priya Sharma", role: "Chief Technology Officer", initials: "PS" },
  { name: "Dr. Rohan Mehta", role: "Head of Healthcare Strategy", initials: "RM" },
  { name: "Anika Singh", role: "Lead Product Designer", initials: "AS" },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About Pi Brains"
        title={
          <>
            We build digital products that{" "}
            <span className="text-gradient">heal healthcare</span>
          </>
        }
        description="Pi Brains was founded in 2022 with a simple belief: healthcare deserves better software. Today, we partner with hospitals, clinics, and health-tech founders across the globe."
      />

      {/* Story section */}
      <section className="relative py-20 sm:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <Reveal>
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-50 border border-brand-100">
                <span className="w-1.5 h-1.5 rounded-full bg-teal-500" />
                <span className="text-xs font-semibold uppercase tracking-[0.15em] text-brand-700">
                  Our story
                </span>
              </span>
              <h2 className="mt-5 font-display text-3xl sm:text-4xl font-bold tracking-tight text-brand-950">
                Born from a frustration with healthcare UX
              </h2>
              <div className="mt-5 space-y-4 text-ink-700 leading-relaxed">
                <p>
                  Our founder watched a relative struggle through a maze of
                  clunky hospital software — endless logins, paper backups,
                  zero mobile access. He thought: this is the 21st century,
                  why does healthcare tech feel stuck in 2005?
                </p>
                <p>
                  Pi Brains was created to change that. We combine deep
                  technical expertise with real clinical insight to ship
                  products that work the way healthcare actually works.
                </p>
                <p>
                  Today we're a 20-person team of engineers, designers, and
                  healthcare specialists, partnering with providers in 8
                  countries.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.15}>
              <div className="relative">
                <div className="aspect-square rounded-3xl bg-gradient-brand p-1">
                  <div className="w-full h-full rounded-3xl bg-brand-950 overflow-hidden relative">
                    <div className="absolute inset-0 bg-grid opacity-10" />
                    <div className="absolute -top-20 -right-20 w-64 h-64 bg-teal-500/30 rounded-full blur-3xl" />
                    <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-brand-500/40 rounded-full blur-3xl" />
                    <div className="relative h-full flex flex-col items-center justify-center p-10 text-center">
                      <div className="font-display text-7xl font-bold text-white tracking-tight">
                        2022
                      </div>
                      <div className="mt-2 text-sm uppercase tracking-[0.2em] text-white/70">
                        Founded
                      </div>
                      <div className="mt-8 grid grid-cols-3 gap-6 text-white">
                        <div>
                          <div className="font-display text-3xl font-bold">
                            8
                          </div>
                          <div className="text-xs text-white/70">Countries</div>
                        </div>
                        <div>
                          <div className="font-display text-3xl font-bold">
                            20
                          </div>
                          <div className="text-xs text-white/70">Team</div>
                        </div>
                        <div>
                          <div className="font-display text-3xl font-bold">
                            50+
                          </div>
                          <div className="text-xs text-white/70">Clients</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="relative py-24 sm:py-32 bg-ink-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="What we stand for"
            title={
              <>
                Values that <span className="text-gradient">guide every build</span>
              </>
            }
            description="Culture isn't a poster on the wall. These are the four principles we hire for, design for, and ship for."
          />

          <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {VALUES.map((v, i) => {
              const Icon = v.icon;
              return (
                <Reveal key={v.title} delay={i * 0.08}>
                  <div className="h-full bg-white rounded-2xl p-7 border border-ink-200/60 hover:border-brand-200 hover:shadow-soft transition-all">
                    <div className="w-11 h-11 rounded-xl bg-gradient-brand flex items-center justify-center">
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                    <h3 className="mt-5 font-display text-base font-bold text-brand-950">
                      {v.title}
                    </h3>
                    <p className="mt-2 text-sm text-ink-500 leading-relaxed">
                      {v.desc}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="relative py-24 sm:py-32">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="The team"
            title={
              <>
                People who care, deeply,{" "}
                <span className="text-gradient">about both</span>
              </>
            }
            description="Engineers who've shipped at scale, designers with an eye for clarity, doctors and nurses who keep us honest."
          />

          <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {TEAM.map((m, i) => (
              <Reveal key={m.name} delay={i * 0.08}>
                <div className="group text-center">
                  <div className="relative inline-block">
                    <div className="w-32 h-32 rounded-2xl bg-gradient-brand flex items-center justify-center font-display text-3xl font-bold text-white shadow-soft group-hover:scale-105 transition-transform">
                      {m.initials}
                    </div>
                    <div className="absolute -bottom-2 -right-2 w-9 h-9 rounded-lg bg-white shadow-soft flex items-center justify-center">
                      <Award className="w-4 h-4 text-teal-500" />
                    </div>
                  </div>
                  <h3 className="mt-5 font-display text-base font-bold text-brand-950">
                    {m.name}
                  </h3>
                  <p className="text-sm text-ink-500">{m.role}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
