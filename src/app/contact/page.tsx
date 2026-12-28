"use client";

import React, { useState } from "react";
import { submitContactMessage, type FrappeSubmissionResult } from "@/lib/frappe-client";

export default function ContactPage() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<FrappeSubmissionResult | null>(null);
  const [form, setForm] = useState({
    name: "",
    email: "",
    topic: "General",
    message: "",
    websiteUrl: "", // honeypot
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (form.websiteUrl) return;
    setLoading(true);
    const res = await submitContactMessage(form);
    setResult(res);
    setLoading(false);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12">
      <p className="font-mono text-xs uppercase tracking-wider text-red font-semibold mb-2">
        Visakhapatnam · Reach Out
      </p>
      <h1 className="font-display text-4xl font-bold mb-3">Contact Us</h1>
      <p className="text-graphite mb-10">
        Questions about proposals, registration, volunteering, accessibility, or Vizag logistics?
      </p>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          {result ? (
            <div className="border-[1.5px] border-ink bg-white p-8">
              <p className="font-mono text-xs text-red font-semibold mb-2">Message Sent</p>
              <h2 className="font-display text-2xl font-bold mb-2">{result.message}</h2>
              <p className="font-mono text-sm bg-cream inline-block px-3 py-1 border border-ink mb-4">
                Reference: {result.referenceId}
              </p>
              <div>
                <button type="button" onClick={() => setResult(null)} className="btn-outline text-sm">
                  Send Another Message
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="border-[1.5px] border-ink bg-white p-6 sm:p-8 space-y-4">
              <input
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={form.websiteUrl}
                onChange={(e) => setForm({ ...form, websiteUrl: e.target.value })}
                className="hidden"
                aria-hidden="true"
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold mb-1">Name *</label>
                  <input
                    required
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="form-field"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-1">Email *</label>
                  <input
                    required
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="form-field"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold mb-1">Topic</label>
                <select
                  value={form.topic}
                  onChange={(e) => setForm({ ...form, topic: e.target.value })}
                  className="form-field"
                >
                  <option value="General">General Inquiry</option>
                  <option value="CFP">Call for Proposals (CFP)</option>
                  <option value="Volunteering">Volunteering</option>
                  <option value="Partnerships">Organizations &amp; Partnerships</option>
                  <option value="Accessibility">Accessibility &amp; Language Support</option>
                  <option value="Vizag Logistics">Vizag Venue &amp; Logistics</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold mb-1">Message *</label>
                <textarea
                  required
                  rows={4}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="form-field"
                />
              </div>

              <button type="submit" disabled={loading} className="btn-red">
                {loading ? "Sending..." : "Send Message"}
              </button>
            </form>
          )}
        </div>

        <aside className="space-y-4">
          <div className="border-[1.5px] border-ink bg-cream p-5">
            <h2 className="font-display font-bold text-lg mb-2">Direct Channels</h2>
            <p className="text-xs text-graphite mb-3">
              Event Dates: <strong>February 19–20</strong><br />
              Location: <strong>Visakhapatnam, Andhra Pradesh</strong>
            </p>
            <p className="font-mono text-xs text-ink">
              General: contact@aisummit.example<br />
              CFP Desk: cfp@aisummit.example
            </p>
          </div>
          <div className="border-[1.5px] border-ink bg-white p-5">
            <h2 className="font-display font-bold text-base mb-2">Quick FAQ</h2>
            <p className="text-xs text-graphite leading-relaxed">
              <strong>Can I present in Telugu?</strong> Yes—Telugu and bilingual sessions are
              warmly welcomed.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
