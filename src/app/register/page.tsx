"use client";

import React, { useState } from "react";
import { Calendar } from "lucide-react";
import { submitRegistration, type FrappeSubmissionResult } from "@/lib/frappe-client";

const ACTIVITIES = [
  "Main Summit (Feb 19–20)",
  "RTIH Hackathon",
  "Regional Outreach (Vizag)",
  "Networking Dinner (RSVP Request)",
];

const CATEGORIES = [
  "Student / Academia",
  "Developer / Community",
  "Farmer / Worker / Civic Group",
  "Startup / Industry",
  "Public Sector / Government",
  "Community Stall Exhibitor",
];

export default function RegisterPage() {
  const [activity, setActivity] = useState(ACTIVITIES[0]);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<FrappeSubmissionResult | null>(null);
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    category: CATEGORIES[0],
    organization: "",
    city: "Visakhapatnam",
    accessibility: "",
    cocAgreed: false,
    privacyAgreed: false,
    websiteUrl: "", // honeypot
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (form.websiteUrl) return;
    setLoading(true);
    const res = await submitRegistration({ ...form, activity });
    setResult(res);
    setLoading(false);
  };

  const downloadIcs = () => {
    const lines = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "BEGIN:VEVENT",
      "SUMMARY:Open Source AI Summit — Visakhapatnam",
      "DTSTART;VALUE=DATE:20270219",
      "DTEND;VALUE=DATE:20270221",
      "LOCATION:Visakhapatnam",
      "END:VEVENT",
      "END:VCALENDAR",
    ].join("\r\n");
    const blob = new Blob([lines], { type: "text/calendar" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "vizag-ai-summit.ics";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12">
      <p className="font-mono text-xs uppercase tracking-wider text-red font-semibold mb-2">
        Visakhapatnam · February 19–20
      </p>
      <h1 className="font-display text-4xl font-bold mb-3">Registration</h1>
      <p className="text-graphite mb-8">
        Register for the main Vizag summit, RTIH Hackathon, Regional Outreach talks, or the
        Networking Dinner.
      </p>

      {/* Activity Tabs */}
      <div className="flex flex-wrap gap-2 mb-8">
        {ACTIVITIES.map((act) => (
          <button
            key={act}
            type="button"
            onClick={() => setActivity(act)}
            className={`border border-ink px-3 py-2 text-xs sm:text-sm font-medium cursor-pointer ${
              activity === act ? "bg-yellow font-semibold" : "bg-white hover:bg-cream"
            }`}
          >
            {act}
          </button>
        ))}
      </div>

      {result ? (
        <div className="border-[1.5px] border-ink bg-white p-8 space-y-4">
          <p className="font-mono text-xs text-red font-semibold">Registration Confirmed</p>
          <h2 className="font-display text-2xl font-bold">{result.message}</h2>
          <p className="font-mono text-sm bg-cream inline-block px-3 py-1 border border-ink">
            Reference: {result.referenceId}
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <button type="button" onClick={downloadIcs} className="btn-outline text-sm">
              <Calendar className="w-4 h-4" /> Add to Calendar (.ics)
            </button>
            <button type="button" onClick={() => setResult(null)} className="btn-red text-sm">
              Register Another Person
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="border-[1.5px] border-ink bg-white p-6 sm:p-8 space-y-5">
          {/* Honeypot */}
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
              <label className="block text-sm font-semibold mb-1">Full Name *</label>
              <input
                required
                type="text"
                maxLength={120}
                value={form.fullName}
                onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                className="form-field"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-1">Email Address *</label>
              <input
                required
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="form-field"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold mb-1">Phone / WhatsApp</label>
              <input
                type="tel"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="form-field"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-1">City / District</label>
              <input
                type="text"
                value={form.city}
                onChange={(e) => setForm({ ...form, city: e.target.value })}
                className="form-field"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2">Participant Category *</label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm">
              {CATEGORIES.map((cat) => (
                <label
                  key={cat}
                  className="flex items-center gap-2 border border-rule px-3 py-2 cursor-pointer bg-paper"
                >
                  <input
                    type="radio"
                    name="category"
                    checked={form.category === cat}
                    onChange={() => setForm({ ...form, category: cat })}
                    className="accent-red"
                  />
                  <span>{cat}</span>
                </label>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold mb-1">
              Organization / Institution / Collective
            </label>
            <input
              type="text"
              value={form.organization}
              onChange={(e) => setForm({ ...form, organization: e.target.value })}
              className="form-field"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold mb-1">
              Language, Accessibility &amp; Dietary Notes
            </label>
            <input
              type="text"
              value={form.accessibility}
              onChange={(e) => setForm({ ...form, accessibility: e.target.value })}
              className="form-field"
              placeholder="e.g., Telugu translation support, wheelchair access"
            />
          </div>

          <div className="space-y-2 text-sm border-t border-rule pt-4">
            <label className="flex items-start gap-2.5 cursor-pointer">
              <input
                required
                type="checkbox"
                checked={form.cocAgreed}
                onChange={(e) => setForm({ ...form, cocAgreed: e.target.checked })}
                className="mt-1 accent-red"
              />
              <span>I agree to uphold the Summit Code of Conduct. *</span>
            </label>
            <label className="flex items-start gap-2.5 cursor-pointer">
              <input
                required
                type="checkbox"
                checked={form.privacyAgreed}
                onChange={(e) => setForm({ ...form, privacyAgreed: e.target.checked })}
                className="mt-1 accent-red"
              />
              <span>I consent to minimal data collection solely for Vizag summit coordination. *</span>
            </label>
          </div>

          <button type="submit" disabled={loading} className="btn-red">
            {loading ? "Submitting..." : `Complete Registration (${activity})`}
          </button>
        </form>
      )}
    </div>
  );
}
