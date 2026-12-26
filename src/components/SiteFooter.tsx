"use client";

import React from "react";
import Link from "next/link";
import { Gamepad2, Github, Linkedin, Mail } from "lucide-react";
import { PROFILE } from "@/data/portfolioData";

export function SiteFooter() {
  return (
    <footer className="border-t-[3px] border-[#18181B] bg-[#F7F2E8]">
      <div className="site-container py-12 space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-1">
            <p className="font-display font-extrabold text-lg sm:text-xl text-[#18181B]">
              {PROFILE.name}
            </p>
            <p className="text-sm sm:text-base text-[#3F3F46] max-w-[65ch]">
              {PROFILE.educationConfirmed.degree}, {PROFILE.educationConfirmed.institution} (Class of 2027)
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="sketch-btn py-2 px-3.5 text-xs sm:text-sm font-mono-tabular"
            >
              <Github className="w-3.5 h-3.5" aria-hidden="true" />
              <span>GitHub</span>
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="sketch-btn py-2 px-3.5 text-xs sm:text-sm font-mono-tabular"
            >
              <Linkedin className="w-3.5 h-3.5" aria-hidden="true" />
              <span>LinkedIn</span>
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              className="sketch-btn py-2 px-3.5 text-xs sm:text-sm font-mono-tabular"
            >
              <Mail className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{PROFILE.email}</span>
            </a>
          </div>
        </div>

        <div className="pt-5 border-t-2 border-[#18181B]/20 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs sm:text-sm text-[#52525B]">
          <p>
            Patiala, Punjab · Built with Next.js App Router, TypeScript &amp; Tailwind CSS.
          </p>
          <Link
            href="/sandbox"
            className="inline-flex items-center gap-2 font-mono-tabular font-bold text-[#18181B] hover:text-[#2D5BFF] transition-colors"
          >
            <Gamepad2 className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Drive the 3D keyboard car (/sandbox) -&gt;</span>
          </Link>
        </div>
      </div>
    </footer>
  );
}
