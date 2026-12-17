"use client";

import { motion } from "framer-motion";
import { MapPin, Calendar } from "lucide-react";
import { profile } from "@/data/profile";
import { SectionHeader } from "./SectionHeader";

export function Journey() {
  return (
    <section id="experience" className="py-24 relative bg-[#0E0E0C] border-y border-[#1F1E1A]">
      <div className="container mx-auto px-6 md:px-12 max-w-6xl">
        <SectionHeader
          index="04"
          eyebrow="Experience"
          title="Where I have been"
          italicWord="shipping"
          description="Hands-on engineering across full-stack marketplaces, enterprise ERP, LLM pipelines, security hardening, and cloud deployments."
        />

        <div className="space-y-8">
          {profile.experience.map((exp, idx) => (
            <motion.article
              key={exp.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="rounded-lg bg-[#121210] border border-[#262520] overflow-hidden"
            >
              {/* Role Header */}
              <div className="p-6 sm:p-8 border-b border-[#22211C] flex flex-col md:flex-row md:items-start justify-between gap-4">
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] px-2 py-0.5 rounded bg-[#D9A043]/10 border border-[#D9A043]/30 text-[#E5C17B]">
                      {exp.type}
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[#8E8A7F]">
                      <MapPin className="w-3 h-3" />
                      {exp.location}
                    </span>
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#F3EFE6]">
                    {exp.role}{" "}
                    <span className="font-serif italic font-normal text-[#D9A043] whitespace-nowrap">
                      @ {exp.company}
                    </span>
                  </h3>
                  <p className="text-sm sm:text-base text-[#A8A396] max-w-3xl leading-relaxed pt-1">
                    {exp.summary}
                  </p>
                </div>

                <div className="inline-flex items-center gap-2 font-mono text-xs px-3 py-1.5 rounded-md bg-[#181815] border border-[#2C2A24] text-[#D9D4C8] whitespace-nowrap w-fit h-fit">
                  <Calendar className="w-3.5 h-3.5 text-[#D9A043]" />
                  {exp.duration}
                </div>
              </div>

              {/* Workstreams (Medowa Globals) */}
              {exp.workstreams && (
                <div className="grid lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-[#22211C]">
                  {exp.workstreams.map((ws) => (
                    <div key={ws.name} className="p-6 sm:p-7 flex flex-col gap-4 h-full">
                      <div>
                        <h4 className="text-lg font-semibold text-[#F3EFE6]">{ws.name}</h4>
                        <p className="font-mono text-[11px] text-[#8E8A7F] mt-0.5">{ws.context}</p>
                      </div>

                      <ul className="space-y-3">
                        {ws.highlights.map((bullet, i) => (
                          <li
                            key={i}
                            className="flex items-start gap-2.5 text-sm text-[#B7B2A6] leading-relaxed"
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-[#D9A043] mt-2 flex-shrink-0" />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="flex flex-wrap gap-1.5 pt-4 mt-auto border-t border-[#1E1D19]">
                        {ws.stack.map((tech) => (
                          <span
                            key={tech}
                            className="font-mono text-[10px] px-2 py-0.5 rounded bg-[#191916] border border-[#2B2923] text-[#C9C3B6]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Direct Highlights (Vinayaka Seals) */}
              {exp.highlights && (
                <div className="p-6 sm:p-8 space-y-5">
                  <ul className="grid md:grid-cols-2 gap-4">
                    {exp.highlights.map((bullet, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2.5 text-sm text-[#B7B2A6] leading-relaxed"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-[#D9A043] mt-2 flex-shrink-0" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="flex flex-wrap gap-1.5 pt-2 border-t border-[#201F1B]">
                    {exp.stack.map((tech) => (
                      <span
                        key={tech}
                        className="font-mono text-[10px] px-2 py-0.5 rounded bg-[#191916] border border-[#2B2923] text-[#C9C3B6]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
