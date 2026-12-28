"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useScroll, useSpring } from "framer-motion";
import { Menu, X, Rss, Globe, Code2, Share2, Mail, MessageSquare } from "lucide-react";

const NAV_LINKS = [
  { href: "/programme", label: "Programme" },
  { href: "/cfp", label: "CFP" },
  { href: "/speakers", label: "Speakers" },
  { href: "/partners", label: "Partners" },
  { href: "/get-involved", label: "Get Involved" },
  { href: "/about", label: "About" },
];

export function ScrollProgressRuler() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 260, damping: 32, restDelta: 0.001 });

  return (
    <div className="fixed top-0 left-0 right-0 z-50 h-[3px] bg-yellow no-print" aria-hidden="true">
      <motion.div className="h-full bg-red origin-left" style={{ scaleX }} />
    </div>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-[3px] z-40 bg-paper/95 backdrop-blur-md no-print">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        <Link href="/" className="flex flex-col leading-tight group">
          <span className="font-display font-bold text-base sm:text-lg tracking-tight text-ink">
            Open Source AI Summit
          </span>
          <span className="font-mono text-[11px] text-graphite">
            Visakhapatnam · Feb 19–20
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-6" aria-label="Primary Navigation">
          {NAV_LINKS.map((item) => {
            const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative text-sm font-medium py-1 editorial-sweep ${
                  active ? "text-ink font-semibold" : "text-graphite hover:text-ink"
                }`}
              >
                {item.label}
                {active && (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute left-0 right-0 -bottom-0.5 h-[2.5px] bg-red"
                  />
                )}
              </Link>
            );
          })}
          <Link href="/register" className="btn-red text-sm py-2 px-4">
            Register
          </Link>
        </nav>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="md:hidden p-2 border border-ink bg-white"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-ink bg-paper px-4 py-4 space-y-3">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="block py-2 text-base font-medium border-b border-rule"
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/register"
            onClick={() => setMobileOpen(false)}
            className="btn-red w-full text-center mt-2"
          >
            Register for Vizag
          </Link>
        </div>
      )}
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="bg-ink text-white border-t-4 border-red no-print">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        <div>
          <h2 className="font-display text-lg font-bold text-yellow mb-2">
            Open Source AI Summit
          </h2>
          <p className="text-sm text-white/80 leading-relaxed mb-3">
            Towards People-Centered AI. Built in the open with communities, educators, workers, and researchers.
          </p>
          <p className="font-mono text-xs text-yellow">Visakhapatnam · February 19–20</p>
        </div>

        <div>
          <h3 className="font-mono text-xs uppercase tracking-wider text-white/60 mb-3">
            Programme
          </h3>
          <ul className="space-y-2 text-sm">
            <li><Link href="/programme" className="hover:text-yellow">Schedules &amp; Tracks</Link></li>
            <li><Link href="/programme?tab=glossary" className="hover:text-yellow">Programme Glossary</Link></li>
            <li><Link href="/#themes" className="hover:text-yellow">10 Core Themes</Link></li>
            <li><Link href="/speakers" className="hover:text-yellow">Speakers &amp; Guests</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="font-mono text-xs uppercase tracking-wider text-white/60 mb-3">
            Participate
          </h3>
          <ul className="space-y-2 text-sm">
            <li><Link href="/register" className="hover:text-yellow">Register</Link></li>
            <li><Link href="/cfp" className="hover:text-yellow">Call for Proposals (CFP)</Link></li>
            <li><Link href="/rules" className="hover:text-yellow">Rules &amp; Guidelines</Link></li>
            <li><Link href="/get-involved" className="hover:text-yellow">Volunteer With Us</Link></li>
            <li><Link href="/get-involved/organizations" className="hover:text-yellow">Organizations</Link></li>
            <li><Link href="/get-involved/individuals" className="hover:text-yellow">Individuals</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="font-mono text-xs uppercase tracking-wider text-white/60 mb-3">
            Connect
          </h3>
          <ul className="space-y-2 text-sm mb-5">
            <li><Link href="/about" className="hover:text-yellow">About the Summit</Link></li>
            <li><Link href="/announcements" className="hover:text-yellow">Announcements</Link></li>
            <li><Link href="/partners" className="hover:text-yellow">Collaborators &amp; Sponsors</Link></li>
            <li><Link href="/contact" className="hover:text-yellow">Contact</Link></li>
          </ul>

          {/* Social Media Icons */}
          <div className="flex flex-wrap items-center gap-3" aria-label="Social media links">
            <a href="https://gitlab.com" target="_blank" rel="noreferrer" aria-label="GitLab Repository" className="p-2 border border-white/25 hover:border-yellow hover:text-yellow transition-colors">
              <Code2 className="w-4 h-4" />
            </a>
            <a href="https://mastodon.social" target="_blank" rel="noreferrer" aria-label="Mastodon" className="p-2 border border-white/25 hover:border-yellow hover:text-yellow transition-colors">
              <Share2 className="w-4 h-4" />
            </a>
            <a href="https://swechaap.org" target="_blank" rel="noreferrer" aria-label="Community Website" className="p-2 border border-white/25 hover:border-yellow hover:text-yellow transition-colors">
              <Globe className="w-4 h-4" />
            </a>
            <Link href="/announcements" aria-label="Announcements & RSS" className="p-2 border border-white/25 hover:border-yellow hover:text-yellow transition-colors">
              <Rss className="w-4 h-4" />
            </Link>
            <Link href="/contact" aria-label="Email Contact" className="p-2 border border-white/25 hover:border-yellow hover:text-yellow transition-colors">
              <Mail className="w-4 h-4" />
            </Link>
            <Link href="/get-involved" aria-label="Community Chat" className="p-2 border border-white/25 hover:border-yellow hover:text-yellow transition-colors">
              <MessageSquare className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>

      <div className="border-t border-white/15">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/70">
          <p>CC BY-SA 4.0  Adopted and developed by Swecha Andhrapradesh</p>
          <div className="flex items-center gap-4">
            <Link href="/rules" className="hover:text-yellow">Code of Conduct</Link>
            <Link href="/rules#privacy" className="hover:text-yellow">Privacy Charter</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
