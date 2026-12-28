"use client";

import React, { useState } from "react";
import Link from "next/link";
import { submitProposal, type FrappeSubmissionResult } from "@/lib/frappe-client";
import { CORE_TRACKS, PROGRAMME_FORMATS, CORE_THEMES } from "@/data/summit-data";

export default function CfpPage() {
  const [checks, setChecks] = useState([false, false, false, false]);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<FrappeSubmissionResult | null>(null);

  const [form, setForm] = useState({
    title: "",
    format: PROGRAMME_FORMATS[3].title,
    track: CORE_TRACKS[0].title,
    theme: CORE_THEMES[0].title,
    abstract: "",
    repoUrl: "",
    datasetUrl: "",
    license: "Apache-2.0 / CC-BY-SA-4.0",
    language: "English",
    speakerName: "",
    speakerEmail: "",
    speakerBio: "",
    avNotes: "",
  });

  const toggleCheck = (idx: number) => {
    setChecks((prev) => prev.map((v, i) => (i === idx ? !v : v)));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const res = await submitProposal({ ...form, opennessChecks: checks });
    setResult(res);
    setLoading(false);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12">
      <p className="font-mono text-xs uppercase tracking-wider text-red font-semibold mb-2">
        Call for Proposals · Visakhapatnam (Feb 19–20)
      </p>
      <h1 className="font-display text-4xl font-bold mb-3">Submit a Proposal</h1>
      <p className="text-graphite mb-8 leading-relaxed">
        We welcome talks, workshops, lightning talks, and grassroots pitches aligned with{" "}
        <strong>fully open-source AI</strong> (open code, open datasets, open architecture, and
        open weights). Please review the{" "}
        <Link href="/rules" className="underline hover:text-red">
          Rules &amp; Guidelines
        </Link>{" "}
        before submitting.
      </p>

      {/* Pre-Form Openness Self-Check */}
      <section className="border-[1.5px] border-ink bg-yellow p-6 mb-10">
        <h2 className="font-display text-xl font-bold mb-3">
          Quick Openness Self-Check
        </h2>
        <div className="space-y-2.5 text-sm">
          {[
            "Will your code, scripts, or prompts be openly inspectable?",
            "Are your datasets publicly documented, consented, and free of hidden extraction?",
            "Can others reproduce or learn from your work without paying a proprietary toll?",
            "Does your session serve everyday people's needs, rights, or public understanding?",
          ].map((question, idx) => (
            <label key={question} className="flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={checks[idx]}
                onChange={() => toggleCheck(idx)}
                className="mt-1 accent-red"
              />
              <span>{question}</span>
            </label>
          ))}
        </div>
      </section>

      {result ? (
        <div className="border-[1.5px] border-ink bg-white p-8">
          <p className="font-mono text-xs text-red font-semibold mb-2">Submission Recorded</p>
          <h2 className="font-display text-2xl font-bold mb-2">{result.message}</h2>
          <p className="font-mono text-sm bg-cream inline-block px-3 py-1 border border-ink mb-4">
            Reference: {result.referenceId}
          </p>
          <div>
            <button
              type="button"
              onClick={() => setResult(null)}
              className="btn-outline text-sm"
            >
              Submit Another Proposal
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="border-[1.5px] border-ink bg-white p-6 sm:p-8 space-y-5">
          <div>
            <label className="block text-sm font-semibold mb-1">Proposal Title *</label>
            <input
              required
              type="text"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              className="form-field"
              placeholder="e.g., Offline Telugu Voice Helper for Village Classrooms"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-semibold mb-1">Format *</label>
              <select
                value={form.format}
                onChange={(e) => setForm({ ...form, format: e.target.value })}
                className="form-field"
              >
                {PROGRAMME_FORMATS.map((f) => (
                  <option key={f.id} value={f.title}>
                    {f.title} ({f.duration})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold mb-1">Core Track *</label>
              <select
                value={form.track}
                onChange={(e) => setForm({ ...form, track: e.target.value })}
                className="form-field"
              >
                {CORE_TRACKS.map((t) => (
                  <option key={t.id} value={t.title}>
                    {t.title}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold mb-1">Primary Theme *</label>
              <select
                value={form.theme}
                onChange={(e) => setForm({ ...form, theme: e.target.value })}
                className="form-field"
              >
                {CORE_THEMES.map((th) => (
                  <option key={th.id} value={th.title}>
                    {th.number} · {th.title}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold mb-1">Abstract &amp; Key Takeaways *</label>
            <textarea
              required
              rows={4}
              value={form.abstract}
              onChange={(e) => setForm({ ...form, abstract: e.target.value })}
              className="form-field"
              placeholder="Describe what you will share, who benefits, and how it stays open."
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold mb-1">Open Code / Model Repo URL</label>
              <input
                type="url"
                value={form.repoUrl}
                onChange={(e) => setForm({ ...form, repoUrl: e.target.value })}
                className="form-field"
                placeholder="https://gitlab.com/..."
              />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-1">Dataset / Documentation URL</label>
              <input
                type="url"
                value={form.datasetUrl}
                onChange={(e) => setForm({ ...form, datasetUrl: e.target.value })}
                className="form-field"
                placeholder="https://..."
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold mb-1">License(s)</label>
              <input
                type="text"
                value={form.license}
                onChange={(e) => setForm({ ...form, license: e.target.value })}
                className="form-field"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-1">Session Language</label>
              <select
                value={form.language}
                onChange={(e) => setForm({ ...form, language: e.target.value })}
                className="form-field"
              >
                <option value="English">English</option>
                <option value="Telugu">Telugu</option>
                <option value="Bilingual (English + Telugu)">Bilingual (English + Telugu)</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-rule pt-4">
            <div>
              <label className="block text-sm font-semibold mb-1">Speaker Name *</label>
              <input
                required
                type="text"
                value={form.speakerName}
                onChange={(e) => setForm({ ...form, speakerName: e.target.value })}
                className="form-field"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-1">Speaker Email *</label>
              <input
                required
                type="email"
                value={form.speakerEmail}
                onChange={(e) => setForm({ ...form, speakerEmail: e.target.value })}
                className="form-field"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold mb-1">Short Speaker Bio *</label>
            <textarea
              required
              rows={2}
              value={form.speakerBio}
              onChange={(e) => setForm({ ...form, speakerBio: e.target.value })}
              className="form-field"
            />
          </div>

          <button type="submit" disabled={loading} className="btn-red">
            {loading ? "Submitting..." : "Submit Proposal"}
          </button>
        </form>
      )}
    </div>
  );
}
