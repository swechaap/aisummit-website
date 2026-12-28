"use client";

import React, { useState } from "react";
import Link from "next/link";
import { submitVolunteer, type FrappeSubmissionResult } from "@/lib/frappe-client";

const ROLES = [
  "Event Operations",
  "Speaker & Stage Support",
  "A/V & Live Streaming",
  "Registration Welcome Desk",
  "Documentation & Open Publishing",
  "Regional Outreach (Vizag)",
  "RTIH Hackathon Mentor",
  "Telugu Translation & Accessibility",
];

export default function GetInvolvedPage() {
  const [selectedRoles, setSelectedRoles] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<FrappeSubmissionResult | null>(null);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    availability: "Both Days (Feb 19–20)",
    skills: "",
    consent: false,
  });

  const toggleRole = (role: string) => {
    setSelectedRoles((prev) =>
      prev.includes(role) ? prev.filter((r) => r !== role) : [...prev, role]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const res = await submitVolunteer({ ...form, roles: selectedRoles });
    setResult(res);
    setLoading(false);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12">
      <p className="font-mono text-xs uppercase tracking-wider text-red font-semibold mb-2">
        Visakhapatnam · Community
      </p>
      <h1 className="font-display text-4xl font-bold mb-3">Get Involved &amp; Volunteer</h1>
      <p className="text-graphite max-w-2xl mb-10">
        A community summit runs on collective effort. Join us as a volunteer in Vizag, or
        explore dedicated pathways for organizations and individuals.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-12">
        <Link href="/get-involved/organizations" className="ink-card p-6 block">
          <p className="font-mono text-xs text-red font-semibold mb-1">Pathway 01</p>
          <h2 className="font-display text-xl font-bold mb-1">For Organizations →</h2>
          <p className="text-sm text-graphite">
            Universities, college clubs, startups, open communities, and public bodies.
          </p>
        </Link>
        <Link href="/get-involved/individuals" className="ink-card p-6 block">
          <p className="font-mono text-xs text-red font-semibold mb-1">Pathway 02</p>
          <h2 className="font-display text-xl font-bold mb-1">For Individuals →</h2>
          <p className="text-sm text-graphite">
            Students, farmers, teachers, workers, developers, and researchers.
          </p>
        </Link>
      </div>

      {result ? (
        <div className="border-[1.5px] border-ink bg-white p-8">
          <p className="font-mono text-xs text-red font-semibold mb-2">Volunteer Application Saved</p>
          <h2 className="font-display text-2xl font-bold mb-2">{result.message}</h2>
          <p className="font-mono text-sm bg-cream inline-block px-3 py-1 border border-ink mb-4">
            Reference: {result.referenceId}
          </p>
          <div>
            <button type="button" onClick={() => setResult(null)} className="btn-outline text-sm">
              Submit Another Application
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="border-[1.5px] border-ink bg-white p-6 sm:p-8 space-y-5">
          <h2 className="font-display text-2xl font-bold">Volunteer With Us</h2>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-semibold mb-1">Full Name *</label>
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
            <div>
              <label className="block text-sm font-semibold mb-1">Phone / WhatsApp *</label>
              <input
                required
                type="tel"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="form-field"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2">Preferred Volunteer Roles</label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm">
              {ROLES.map((role) => (
                <label key={role} className="flex items-center gap-2 border border-rule px-3 py-2 bg-paper cursor-pointer">
                  <input
                    type="checkbox"
                    checked={selectedRoles.includes(role)}
                    onChange={() => toggleRole(role)}
                    className="accent-red"
                  />
                  <span>{role}</span>
                </label>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold mb-1">Availability</label>
            <select
              value={form.availability}
              onChange={(e) => setForm({ ...form, availability: e.target.value })}
              className="form-field"
            >
              <option value="Both Days (Feb 19–20)">Both Days (Feb 19–20)</option>
              <option value="Pre-event Outreach + Main Summit">Pre-event Outreach + Main Summit</option>
              <option value="Feb 19 Only">Feb 19 Only</option>
              <option value="Feb 20 Only">Feb 20 Only</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold mb-1">Languages &amp; Skills</label>
            <input
              type="text"
              value={form.skills}
              onChange={(e) => setForm({ ...form, skills: e.target.value })}
              className="form-field"
              placeholder="e.g., Telugu, English, A/V, facilitation, documentation"
            />
          </div>

          <label className="flex items-start gap-2.5 text-sm cursor-pointer">
            <input
              required
              type="checkbox"
              checked={form.consent}
              onChange={(e) => setForm({ ...form, consent: e.target.checked })}
              className="mt-1 accent-red"
            />
            <span>I agree to the Summit Code of Conduct and volunteer coordination contact. *</span>
          </label>

          <button type="submit" disabled={loading} className="btn-red">
            {loading ? "Submitting..." : "Apply as Volunteer"}
          </button>
        </form>
      )}
    </div>
  );
}
