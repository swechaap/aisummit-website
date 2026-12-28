"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ANNOUNCEMENTS } from "@/data/summit-data";

export function AnnouncementMarquee() {
  const items = [...ANNOUNCEMENTS, ...ANNOUNCEMENTS];

  return (
    <div className="border-b-[1.5px] border-ink bg-yellow overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-2.5 flex items-center justify-between gap-4">
        <div className="flex-1 overflow-hidden">
          <motion.div
            animate={{ x: ["0%", "-50%"] }}
            transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
            className="flex items-center gap-8 w-max"
          >
            {items.map((ann, idx) => (
              <Link
                key={`${ann.slug}-${idx}`}
                href={`/announcements/${ann.slug}`}
                className="inline-flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-ink whitespace-nowrap hover:underline"
              >
                <span className="font-mono text-[11px] text-red font-bold">
                  {ann.category}
                </span>
                <span>{ann.title}</span>
              </Link>
            ))}
          </motion.div>
        </div>

        <Link
          href="/announcements"
          className="font-mono text-xs font-semibold underline text-ink shrink-0"
        >
          All updates
        </Link>
      </div>
    </div>
  );
}

const TIMELINE_STEPS = [
  { step: "01", title: "Regional Outreach", desc: "Community and campus talks in and around Vizag." },
  { step: "02", title: "RTIH Hackathon", desc: "Collaborative build challenge for open AI solutions." },
  { step: "03", title: "Open CFP", desc: "Call for talks, workshops, pitches, and stalls." },
  { step: "04", title: "Networking Dinner", desc: "Gathering for partners, speakers, and organizers." },
  { step: "05", title: "Main Summit", desc: "Two days in Visakhapatnam on Feb 19–20." },
];

export function RoadToVizagTimeline() {
  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-20 border-t border-rule">
      <p className="font-mono text-xs text-red font-semibold mb-1">
        Summit Journey
      </p>
      <h2 className="font-display text-3xl font-bold mb-12">
        Road to Visakhapatnam (Feb 19–20)
      </h2>

      {/* Cardless Milestones Along a Continuous Red Horizon Rail */}
      <div className="relative pt-6">
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="hidden lg:block absolute left-0 right-0 top-1.5 h-[2px] bg-red origin-left"
          aria-hidden="true"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 relative z-10">
          {TIMELINE_STEPS.map((item, idx) => (
            <motion.div
              key={item.step}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.45,
                delay: idx * 0.09,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative flex flex-col gap-1.5 pt-2"
            >
              <span
                className="hidden lg:block absolute -top-[25px] left-0 w-3 h-3 rounded-full bg-yellow border-[1.5px] border-ink"
                aria-hidden="true"
              />
              <span className="font-mono text-xs font-bold text-red">{item.step}</span>
              <h3 className="font-display font-bold text-lg text-ink">{item.title}</h3>
              <p className="text-xs sm:text-sm text-graphite leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
