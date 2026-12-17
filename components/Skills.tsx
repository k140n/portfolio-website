"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { skills, type SkillGroup } from "@/data/skills";
import { SectionHeader } from "./SectionHeader";

type TrackFilter = "all" | SkillGroup["track"];

const filterTabs: Array<{ id: TrackFilter; label: string }> = [
  { id: "all", label: "All Stack" },
  { id: "cloud", label: "Cloud & Linux" },
  { id: "ai", label: "AI / ML & Agents" },
  { id: "fullstack", label: "Full-Stack" },
  { id: "core", label: "Data & Security" },
];

export function Skills() {
  const [activeTrack, setActiveTrack] = useState<TrackFilter>("all");

  const visibleGroups =
    activeTrack === "all" ? skills : skills.filter((group) => group.track === activeTrack);

  return (
    <section id="skills" className="py-24 relative bg-[#0E0E0C] border-y border-[#1F1E1A]">
      <div className="container mx-auto px-6 md:px-12 max-w-6xl">
        <SectionHeader
          index="02"
          eyebrow="Technical Stack"
          title="Tools, systems &"
          italicWord="capabilities"
          description="Consolidated from hands-on project work across Software Engineering, AI/ML, and DevOps / Cloud."
          rightSlot={
            <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Filter technical skills">
              {filterTabs.map((tab) => {
                const active = activeTrack === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveTrack(tab.id)}
                    className={`font-mono text-[11px] px-3 py-1.5 rounded-md border transition-colors cursor-pointer ${
                      active
                        ? "bg-[#F3EFE6] text-[#0B0B0A] border-[#F3EFE6] font-medium"
                        : "bg-[#141411] text-[#9C978B] border-[#292822] hover:text-[#F3EFE6] hover:border-[#3E3C33]"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          }
        />

        <div
          className={`grid grid-cols-1 gap-px bg-[#24231E] border border-[#24231E] rounded-lg overflow-hidden ${
            visibleGroups.length === 2
              ? "md:grid-cols-2"
              : "md:grid-cols-2 lg:grid-cols-3"
          }`}
        >
          {visibleGroups.map((skillGroup, index) => {
            const isFullWidthFooter =
              activeTrack === "all" && index === visibleGroups.length - 1;
            return (
              <motion.div
                key={skillGroup.category}
                layout
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.03, duration: 0.3 }}
                className={`bg-[#121210] p-6 hover:bg-[#161613] transition-colors ${
                  isFullWidthFooter
                    ? "md:col-span-2 lg:col-span-3 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                    : "flex flex-col justify-start gap-4"
                }`}
              >
                <div
                  className={`flex items-baseline gap-3 ${
                    isFullWidthFooter ? "sm:flex-shrink-0" : "justify-between"
                  }`}
                >
                  <span className="font-mono text-[11px] text-[#D9A043]">
                    {isFullWidthFooter ? skillGroup.code : ""}
                  </span>
                  <h3 className="text-base font-semibold text-[#F3EFE6] mr-auto">
                    {skillGroup.category}
                  </h3>
                  {!isFullWidthFooter && (
                    <span className="font-mono text-[11px] text-[#D9A043]">
                      {skillGroup.code}
                    </span>
                  )}
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {skillGroup.items.map((skill) => (
                    <span
                      key={skill}
                      className="font-mono text-[11px] px-2.5 py-1 rounded bg-[#1A1A16] border border-[#2B2923] text-[#C9C3B6] hover:border-[#D9A043]/40 hover:text-[#F3EFE6] transition-colors cursor-default"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
