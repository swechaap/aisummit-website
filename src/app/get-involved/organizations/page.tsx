"use client";

import React, { useState } from "react";
import { submitOrganizationInquiry, type FrappeSubmissionResult } from "@/lib/frappe-client";

const ORG_GROUPS = [
  {
    title: "Government & Public Sector",
    desc: "Collaborate on public-interest AI pilots, civic service workflows, and transparent governance dialogues.",
  },
  {
    title: "Academic & Professional Bodies",
    desc: "Universities, college clubs, ACM, and IEEE chapters can host regional outreach, student cohorts, and dataset drives.",
  },
  {
    title: "Industry & Enterprise",
    desc: "Local startups and companies can sponsor the summit, join the Startup Showcase, or support open-source bounties.",
  },
  {
    title: "Open Communities",
    desc: "Wikimedia, OpenStreetMap, and regional FOSS groups can host Community Stalls, sprints, and hands-on workshops.",
  },
];

export default function OrganizationsPage() {
  const [activeTab, setActiveTab] = useState(0);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<FrappeSubmissionResult | null>(null);
  const [form, setForm] = useState({
    orgName: "",
    category: ORG_GROUPS[0].title,
    contactName: "",
    email: "",
    engagementType: "Sponsor / Partner",
    message: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const res = await submitOrganizationInquiry(form);
    setResult(res);
    setLoading(false);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12">
      <p className="font-mono text-xs uppercase tracking-wider text-red font-semibold mb-2">
        Get Involved · Organizations
      </p>
      <h1 className="font-display text-4xl font-bold mb-3">For Organizations</h1>
      <p className="text-graphite max-w-2xl mb-8">
        Partner with the Visakhapatnam summit to support open-source AI infrastructure,
        education, and community stalls.
      </p>

      {/* 4 Organization Tabs */}
      <div className="flex flex-wrap gap-2 mb-6">
        {ORG_GROUPS.map((g, idx) => (
          <button
            key={g.title}
            type="button"
            onClick={() => setActiveTab(idx)}
            className={`border border-ink px-3 py-2 text-xs sm:text-sm font-medium cursor-pointer ${
              activeTab === idx ? "bg-yellow font-semibold" : "bg-white hover:bg-cream"
            }`}
          >
            {g.title}
          </button>
        ))}
      </div>

      <div className="border-[1.5px] border-ink bg-cream p-6 mb-10">
        <h2 className="font-display text-xl font-bold mb-2">{ORG_GROUPS[activeTab].title}</h2>
        <p className="text-sm text-ink leading-relaxed">{ORG_GROUPS[activeTab].desc}</p>
      </div>

      {result ? (
        <div className="border-[1.5px] border-ink bg-white p-8">
          <p className="font-mono text-xs text-red font-semibold mb-2">Inquiry Logged</p>
          <h2 className="font-display text-2xl font-bold mb-2">{result.message}</h2>
          <p className="font-mono text-sm bg-cream inline-block px-3 py-1 border border-ink">
            Reference: {result.referenceId}
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="border-[1.5px] border-ink bg-white p-6 sm:p-8 space-y-4">
          <h2 className="font-display text-2xl font-bold">Organization Inquiry</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold mb-1">Organization Name *</label>
              <input
                required
                type="text"
                value={form.orgName}
                onChange={(e) => setForm({ ...form, orgName: e.target.value })}
                className="form-field"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-1">Category *</label>
              <select
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                className="form-field"
              >
                {ORG_GROUPS.map((g) => (
                  <option key={g.title} value={g.title}>
                    {g.title}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold mb-1">Contact Person *</label>
              <input
                required
                type="text"
                value={form.contactName}
                onChange={(e) => setForm({ ...form, contactName: e.target.value })}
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
            <label className="block text-sm font-semibold mb-1">How would you like to collaborate?</label>
            <textarea
              required
              rows={3}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              className="form-field"
              placeholder="Sponsorship, Community Stall, Regional Outreach, RTIH Hackathon support..."
            />
          </div>

          <button type="submit" disabled={loading} className="btn-red">
            {loading ? "Sending..." : "Send Organization Inquiry"}
          </button>
        </form>
      )}
    </div>
  );
}
