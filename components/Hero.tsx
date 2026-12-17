"use client";

import { motion } from "framer-motion";
import { ArrowRight, MapPin } from "lucide-react";
import { GithubIcon as Github, LinkedinIcon as Linkedin } from "@/components/Icons";
import { Terminal } from "./Terminal";
import { ResumeDropdown } from "./ResumeDropdown";
import { profile } from "@/data/profile";
import Link from "next/link";

export function Hero() {
  return (
    <section className="relative z-20 pt-28 pb-16 md:pt-36 md:pb-20">
      {/* Decorative grid/glow clipped inside its own layer so dropdowns are never clipped */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute inset-0 bg-grid-subtle opacity-60"
          style={{
            maskImage: "radial-gradient(ellipse 75% 65% at 50% 35%, #000 35%, transparent 100%)",
            WebkitMaskImage: "radial-gradient(ellipse 75% 65% at 50% 35%, #000 35%, transparent 100%)",
          }}
        />
        <div className="absolute -top-24 right-1/4 w-[28rem] h-[28rem] rounded-full bg-[#D9A043]/[0.05] blur-[120px]" />
      </div>

      <div className="container mx-auto px-6 md:px-12 relative z-10 max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Editorial Column */}
          <div className="lg:col-span-7 relative z-20 flex flex-col gap-6 min-w-0">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="flex flex-wrap items-center gap-3"
            >
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#2E2C26] bg-[#131311] text-[11px] font-mono tracking-wide text-[#D9D4C8]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#34C759]" />
                {profile.statusLabel}
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#8E8A7F]">
                <MapPin className="w-3 h-3" />
                {profile.contact.location}
              </span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, delay: 0.06 }}
            >
              <h1 className="text-[2.5rem] sm:text-5xl xl:text-[3.75rem] font-semibold tracking-[-0.03em] leading-[1.06] text-[#F3EFE6]">
                Building reliable
                <br className="hidden sm:block" />{" "}
                <span className="font-serif italic font-normal text-[#D9A043] tracking-normal">
                  software, AI agents,
                </span>
                <br className="hidden sm:block" />{" "}
                <span className="sm:whitespace-nowrap">&amp; cloud infrastructure.</span>
              </h1>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, delay: 0.14 }}
              className="text-base sm:text-lg text-[#9C978B] max-w-2xl leading-relaxed"
            >
              {profile.bio}
            </motion.p>

            {/* Primary Actions */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, delay: 0.22 }}
              className="flex flex-wrap items-center gap-3 pt-1"
            >
              <Link
                href="#projects"
                className="group inline-flex items-center gap-2 px-5 py-3 bg-[#F3EFE6] text-[#0B0B0A] rounded-md text-sm font-medium hover:bg-[#D9A043] transition-colors"
              >
                Explore Projects
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </Link>

              <ResumeDropdown variant="outline" align="left" direction="up" label="Download Resume" />

              <div className="flex items-center gap-2 sm:ml-2">
                <a
                  href={profile.contact.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                  className="p-3 rounded-md border border-[#2C2A24] bg-[#121210] text-[#C9C3B6] hover:text-[#F3EFE6] hover:border-[#D9A043]/50 transition-colors"
                >
                  <Github className="w-4 h-4" />
                </a>
                <a
                  href={profile.contact.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="p-3 rounded-md border border-[#2C2A24] bg-[#121210] text-[#C9C3B6] hover:text-[#F3EFE6] hover:border-[#D9A043]/50 transition-colors"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
              </div>
            </motion.div>
          </div>

          {/* Right Interactive Terminal */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.25 }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <Terminal />
          </motion.div>
        </div>

        {/* Bottom Editorial Metrics Strip */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.35 }}
          className="mt-16 pt-8 border-t border-[#24231E] grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8"
        >
          {profile.stats.map((stat) => (
            <div key={stat.label} className="space-y-1">
              <div className="font-serif text-2xl sm:text-3xl text-[#F3EFE6] tracking-tight">
                {stat.value}
              </div>
              <div className="font-mono text-[11px] text-[#8E8A7F] leading-snug">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
