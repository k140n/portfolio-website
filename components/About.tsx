"use client";

import { motion } from "framer-motion";
import { SectionHeader } from "./SectionHeader";
import { profile } from "@/data/profile";

export function About() {
  return (
    <section id="about" className="py-24 relative">
      <div className="container mx-auto px-6 md:px-12 max-w-6xl">
        <SectionHeader
          index="01"
          eyebrow="Profile & Focus"
          title="Engineering across"
          italicWord="three disciplines"
          description="Practical full-stack product delivery paired with applied LLM engineering and cloud-native infrastructure."
        />

        <div className="grid lg:grid-cols-12 gap-12 items-start">
          {/* Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-5 space-y-6"
          >
            <p className="text-base sm:text-lg text-[#C9C3B6] leading-relaxed">
              {profile.description}
            </p>
            <p className="text-sm sm:text-base text-[#9C978B] leading-relaxed">
              I enjoy taking software from an early schema or Figma screen all the way to a
              containerized server with healthchecks, hardened endpoints, clean Git hygiene, and
              clear documentation. Right now, I&apos;m deepening my skills in{" "}
              <span className="text-[#F3EFE6]">
                {profile.currentlyLearning.slice(0, -1).join(", ")}
              </span>
              , and{" "}
              <span className="text-[#F3EFE6]">
                {profile.currentlyLearning[profile.currentlyLearning.length - 1]}
              </span>
              .
            </p>

            {/* Open To & Languages */}
            <div className="pt-5 border-t border-[#24231E] grid sm:grid-cols-2 gap-6">
              <div>
                <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#8E8A7F] mb-2.5">
                  Open to Roles
                </div>
                <ul className="space-y-1.5 text-sm text-[#D9D4C8]">
                  {profile.openTo.map((role) => (
                    <li key={role} className="flex items-center gap-2">
                      <span className="w-1 h-1 rounded-full bg-[#D9A043]" />
                      {role}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#8E8A7F] mb-2.5">
                  Languages
                </div>
                <ul className="space-y-1.5 text-sm text-[#D9D4C8]">
                  {profile.languages.map((lang) => (
                    <li key={lang.name} className="flex items-center justify-between gap-2 max-w-[200px]">
                      <span>{lang.name}</span>
                      <span className="font-mono text-[11px] text-[#8E8A7F]">{lang.level}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>

          {/* 3 Architectural Pillar Rows */}
          <div className="lg:col-span-7 border border-[#262520] rounded-lg overflow-hidden divide-y divide-[#262520] bg-[#121210]">
            {profile.pillars.map((pillar, index) => (
              <motion.div
                key={pillar.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                className="p-6 sm:p-7 hover:bg-[#171714] transition-colors"
              >
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1.5 mb-2.5">
                  <div className="flex items-baseline gap-3 min-w-0">
                    <span className="font-mono text-xs text-[#D9A043] flex-shrink-0">{pillar.index}</span>
                    <h3 className="text-lg font-semibold text-[#F3EFE6]">{pillar.title}</h3>
                  </div>
                  <span className="font-mono text-[11px] text-[#8E8A7F] sm:whitespace-nowrap flex-shrink-0 sm:pl-0 pl-7">
                    {pillar.subtitle}
                  </span>
                </div>
                <p className="text-sm text-[#9C978B] leading-relaxed mb-4 sm:pl-7">
                  {pillar.description}
                </p>
                <div className="flex flex-wrap gap-2 sm:pl-7">
                  {pillar.highlights.map((item) => (
                    <span
                      key={item}
                      className="font-mono text-[11px] px-2.5 py-1 rounded bg-[#1A1A16] border border-[#2B2923] text-[#C9C3B6]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
