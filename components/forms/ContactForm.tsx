"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, Check, Loader2 } from "lucide-react";

export function ContactForm() {
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    type: "Hospital / Clinic",
    budget: "$2,500 – $10,000",
    message: "",
  });

  const onChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    // Simulate API
    await new Promise((r) => setTimeout(r, 1200));
    setSubmitting(false);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="h-full min-h-[560px] flex flex-col items-center justify-center text-center bg-white rounded-2xl border border-ink-200/60 p-10"
      >
        <div className="w-16 h-16 rounded-2xl bg-gradient-brand flex items-center justify-center shadow-soft">
          <Check className="w-8 h-8 text-white" />
        </div>
        <h3 className="mt-6 font-display text-2xl font-bold text-brand-950">
          Message sent!
        </h3>
        <p className="mt-3 text-ink-500 max-w-md">
          Thanks {form.name || "there"} — we received your message. A real
          human from the Pi Brains team will reply within 24 hours.
        </p>
        <button
          onClick={() => {
            setSubmitted(false);
            setForm({
              name: "",
              email: "",
              company: "",
              type: "Hospital / Clinic",
              budget: "$2,500 – $10,000",
              message: "",
            });
          }}
          className="mt-6 text-sm font-semibold text-brand-700 hover:text-brand-900"
        >
          Send another message
        </button>
      </motion.div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      className="bg-white rounded-2xl border border-ink-200/60 p-6 sm:p-8 shadow-soft"
    >
      <h2 className="font-display text-2xl font-bold text-brand-950">
        Tell us about your project
      </h2>
      <p className="mt-1 text-sm text-ink-500">
        The more we know, the better we can help.
      </p>

      <div className="mt-6 grid sm:grid-cols-2 gap-4">
        <Field
          label="Your name"
          name="name"
          value={form.name}
          onChange={onChange}
          required
          placeholder="Dr. Sarah Mitchell"
        />
        <Field
          label="Work email"
          name="email"
          type="email"
          value={form.email}
          onChange={onChange}
          required
          placeholder="you@hospital.com"
        />
        <Field
          label="Organization"
          name="company"
          value={form.company}
          onChange={onChange}
          placeholder="Westbrook Hospital"
        />
        <div>
          <Label>I'm interested in</Label>
          <select
            name="type"
            value={form.type}
            onChange={onChange}
            className="w-full mt-1.5 px-4 py-2.5 rounded-xl bg-ink-50 border border-ink-200 text-sm text-brand-950 focus:outline-none focus:ring-2 focus:ring-brand-300 focus:bg-white"
          >
            <option>Hospital / Clinic</option>
            <option>Diagnostic Lab</option>
            <option>Telemedicine Platform</option>
            <option>Health-tech Startup</option>
            <option>PiHMS Subscription</option>
            <option>Other</option>
          </select>
        </div>
        <div className="sm:col-span-2">
          <Label>Estimated budget</Label>
          <select
            name="budget"
            value={form.budget}
            onChange={onChange}
            className="w-full mt-1.5 px-4 py-2.5 rounded-xl bg-ink-50 border border-ink-200 text-sm text-brand-950 focus:outline-none focus:ring-2 focus:ring-brand-300 focus:bg-white"
          >
            <option>Under $2,500</option>
            <option>$2,500 – $10,000</option>
            <option>$10,000 – $50,000</option>
            <option>$50,000+</option>
            <option>Monthly subscription</option>
            <option>Not sure yet</option>
          </select>
        </div>
        <div className="sm:col-span-2">
          <Label>Tell us a bit more</Label>
          <textarea
            name="message"
            value={form.message}
            onChange={onChange}
            rows={4}
            required
            placeholder="What are you trying to achieve? Any timelines, constraints, or nice-to-haves?"
            className="w-full mt-1.5 px-4 py-3 rounded-xl bg-ink-50 border border-ink-200 text-sm text-brand-950 focus:outline-none focus:ring-2 focus:ring-brand-300 focus:bg-white resize-none"
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="mt-6 w-full inline-flex items-center justify-center gap-2 bg-gradient-brand text-white text-sm font-semibold px-6 py-3.5 rounded-xl shadow-soft hover:shadow-elevated transition-all disabled:opacity-60"
      >
        {submitting ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            Sending…
          </>
        ) : (
          <>
            Send message
            <Send className="w-4 h-4" />
          </>
        )}
      </button>

      <p className="mt-3 text-xs text-ink-500 text-center">
        By submitting, you agree to our privacy policy. We never share your data.
      </p>
    </form>
  );
}

function Label({ children }: { children: React.ReactNode }) {
  return (
    <label className="text-xs font-semibold uppercase tracking-wider text-ink-700">
      {children}
    </label>
  );
}

function Field({
  label,
  name,
  type = "text",
  value,
  onChange,
  required,
  placeholder,
}: {
  label: string;
  name: string;
  type?: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  required?: boolean;
  placeholder?: string;
}) {
  return (
    <div>
      <Label>
        {label}
        {required && <span className="text-teal-500">*</span>}
      </Label>
      <input
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        required={required}
        placeholder={placeholder}
        className="w-full mt-1.5 px-4 py-2.5 rounded-xl bg-ink-50 border border-ink-200 text-sm text-brand-950 placeholder:text-ink-500 focus:outline-none focus:ring-2 focus:ring-brand-300 focus:bg-white"
      />
    </div>
  );
}
