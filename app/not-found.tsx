import Link from "next/link";
import { ArrowLeft, Brain } from "lucide-react";

export default function NotFound() {
  return (
    <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-soft" />
      <div className="absolute inset-0 bg-grid opacity-50" />
      <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-96 h-96 bg-brand-200/40 rounded-full blur-3xl" />

      <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="w-16 h-16 rounded-2xl bg-gradient-brand flex items-center justify-center mx-auto shadow-soft">
          <Brain className="w-8 h-8 text-white" />
        </div>
        <h1 className="mt-8 font-display text-7xl sm:text-8xl font-bold text-brand-950 tracking-tight">
          404
        </h1>
        <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-brand-900">
          Page not found
        </h2>
        <p className="mt-4 text-ink-500 max-w-md mx-auto">
          The page you're looking for has either moved, been retired, or never
          existed. Let's get you back on track.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex items-center gap-2 bg-gradient-brand text-white text-sm font-semibold px-6 py-3.5 rounded-xl shadow-soft hover:shadow-elevated hover:scale-[1.02] transition-all"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to home
        </Link>
      </div>
    </section>
  );
}
