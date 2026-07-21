import Link from "next/link";
import { Brain, Mail, MapPin, Phone } from "lucide-react";

// Inline social icons (lucide doesn't export these branded ones)
const Github = ({ className }: { className?: string }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M12 .5C5.7.5.7 5.5.7 11.9c0 5 3.2 9.2 7.7 10.7.6.1.8-.2.8-.5v-2c-3.1.7-3.8-1.3-3.8-1.3-.5-1.3-1.2-1.6-1.2-1.6-1-.7.1-.7.1-.7 1.1.1 1.7 1.2 1.7 1.2 1 1.7 2.6 1.2 3.3.9.1-.7.4-1.2.7-1.5-2.5-.3-5.1-1.3-5.1-5.6 0-1.2.4-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.2 1.2.9-.3 1.9-.4 2.9-.4s2 .1 2.9.4c2.2-1.5 3.2-1.2 3.2-1.2.6 1.6.2 2.8.1 3.1.7.8 1.2 1.9 1.2 3.1 0 4.3-2.6 5.3-5.1 5.6.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.5 4.5-1.5 7.7-5.7 7.7-10.7C23.3 5.5 18.3.5 12 .5z" />
  </svg>
);

const Twitter = ({ className }: { className?: string }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const Linkedin = ({ className }: { className?: string }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.94v5.67H9.37V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56z" />
  </svg>
);

const FOOTER_LINKS = {
  Company: [
    { href: "/about", label: "About" },
    { href: "/portfolio", label: "Portfolio" },
    { href: "/blog", label: "Blog" },
    { href: "/contact", label: "Contact" },
  ],
  Services: [
    { href: "/services", label: "Web Development" },
    { href: "/services", label: "Custom Software" },
    { href: "/services", label: "Mobile Apps" },
    { href: "/services", label: "UI/UX Design" },
  ],
  Healthcare: [
    { href: "/healthcare-solutions", label: "Hospital Websites" },
    { href: "/healthcare-solutions", label: "Patient Portals" },
    { href: "/healthcare-solutions", label: "Telemedicine" },
    { href: "/healthcare-solutions", label: "PiHMS Platform" },
  ],
  Legal: [
    { href: "#", label: "Privacy Policy" },
    { href: "#", label: "Terms of Service" },
    { href: "#", label: "HIPAA" },
    { href: "#", label: "GDPR" },
  ],
};

export function Footer() {
  return (
    <footer className="relative bg-brand-950 text-ink-200 overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-[0.04]" />
      <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-teal-500/10 rounded-full blur-3xl" />

      <div className="container relative mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-10 lg:gap-12">
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2.5 group">
              <div className="w-10 h-10 rounded-xl bg-gradient-brand flex items-center justify-center shadow-soft">
                <Brain className="w-5 h-5 text-white" strokeWidth={2.2} />
              </div>
              <div className="flex flex-col leading-tight">
                <span className="font-display font-bold text-xl text-white">
                  Pi Brains
                </span>
                <span className="text-[10px] uppercase tracking-[0.18em] text-teal-400 font-medium">
                  Healthcare Tech
                </span>
              </div>
            </Link>
            <p className="mt-5 text-sm text-ink-300 leading-relaxed max-w-sm">
              We build digital products purpose-engineered for healthcare —
              from hospital websites to our flagship PiHMS platform.
            </p>

            <div className="mt-6 space-y-2.5 text-sm text-ink-300">
              <a
                href="mailto:hello@pibrains.com"
                className="flex items-center gap-2.5 hover:text-teal-400 transition-colors"
              >
                <Mail className="w-4 h-4" />
                hello@pibrains.com
              </a>
              <a
                href="tel:+1234567890"
                className="flex items-center gap-2.5 hover:text-teal-400 transition-colors"
              >
                <Phone className="w-4 h-4" />
                +1 (234) 567-890
              </a>
              <div className="flex items-center gap-2.5">
                <MapPin className="w-4 h-4" />
                San Francisco, CA
              </div>
            </div>

            <div className="mt-6 flex items-center gap-2">
              {[
                { icon: Github, href: "#", label: "GitHub" },
                { icon: Twitter, href: "#", label: "Twitter" },
                { icon: Linkedin, href: "#", label: "LinkedIn" },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 rounded-lg glass-dark flex items-center justify-center hover:bg-teal-500/20 hover:text-teal-400 transition-colors"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {Object.entries(FOOTER_LINKS).map(([title, links]) => (
            <div key={title}>
              <h3 className="font-display font-semibold text-sm text-white mb-4 tracking-wide">
                {title}
              </h3>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-ink-300 hover:text-teal-400 transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-ink-300">
            © {new Date().getFullYear()} Pi Brains Inc. All rights reserved.
          </p>
          <p className="text-xs text-ink-300 flex items-center gap-1.5">
            Crafted with <span className="text-teal-400">♥</span> for healthcare.
          </p>
        </div>
      </div>
    </footer>
  );
}
