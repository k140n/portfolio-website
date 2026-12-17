"use client";

import { motion } from "framer-motion";
import { GraduationCap, Award, ExternalLink } from "lucide-react";
import { profile } from "@/data/profile";
import { SectionHeader } from "./SectionHeader";

export function Education() {
  return (
    <section id="education" className="py-24 relative bg-[#0E0E0C] border-y border-[#1F1E1A]">
      <div className="container mx-auto px-6 md:px-12 max-w-6xl">
        <SectionHeader
          index="06"
          eyebrow="Credentials"
          title="Education &"
          italicWord="certifications"
          description="Academic foundations in Computer Science paired with ongoing specialization in AI/ML."
        />

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Education */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-2.5 mb-2">
              <GraduationCap className="w-4 h-4 text-[#D9A043]" />
              <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#9C978B]">
                Academic Degree
              </span>
            </div>

            {profile.education.map((edu) => (
              <motion.div
                key={edu.degree}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="p-6 sm:p-7 rounded-lg bg-[#121210] border border-[#262520] space-y-4"
              >
                <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
                  <span className="text-[#D9A043]">{edu.duration}</span>
                  <span className="px-2 py-0.5 rounded bg-[#1A1A16] border border-[#2C2A24] text-[#F3EFE6]">
                    CGPA {edu.cgpa}
                  </span>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-[#F3EFE6] leading-snug">
                    {edu.degree}
                  </h3>
                  <p className="text-sm text-[#9C978B] mt-1">
                    {edu.institution} · {edu.location}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#22211C] space-y-2">
                  <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#9C978B]">
                    Core Coursework
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {edu.coursework.map((course) => (
                      <span
                        key={course}
                        className="font-mono text-[10.5px] px-2.5 py-1 rounded bg-[#181815] border border-[#2A2822] text-[#C9C3B6]"
                      >
                        {course}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}

            {/* Complementary Additional Details Card */}
            <div className="p-6 rounded-lg bg-[#121210] border border-[#262520] space-y-5">
              <div>
                <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#D9A043] mb-2.5">
                  Focus Areas
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {profile.interests.map((interest) => (
                    <span
                      key={interest}
                      className="font-mono text-[10.5px] px-2.5 py-1 rounded bg-[#181815] border border-[#2A2822] text-[#C9C3B6]"
                    >
                      {interest}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-[#22211C]">
                <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#9C978B] mb-2.5">
                  Languages
                </div>
                <div className="grid grid-cols-2 gap-3">
                  {profile.languages.map((lang) => (
                    <div
                      key={lang.name}
                      className="p-3 rounded-md bg-[#171714] border border-[#282721]"
                    >
                      <div className="text-sm font-medium text-[#F3EFE6]">{lang.name}</div>
                      <div className="font-mono text-[10px] text-[#9C978B] mt-0.5">
                        {lang.level}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Certifications */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center gap-2.5 mb-2">
              <Award className="w-4 h-4 text-[#D9A043]" />
              <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#9C978B]">
                Certifications &amp; Training
              </span>
            </div>

            <div className="rounded-lg border border-[#262520] bg-[#121210] divide-y divide-[#22211C] overflow-hidden">
              {profile.certifications.map((cert, idx) => (
                <motion.div
                  key={cert.name}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.05 }}
                  className="p-5 sm:p-6 hover:bg-[#171714] transition-colors"
                >
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-base sm:text-lg font-semibold text-[#F3EFE6]">
                          {cert.name}
                        </h3>
                        {cert.badge && (
                          <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-[#D9A043]/10 border border-[#D9A043]/30 text-[#E5C17B]">
                            {cert.badge}
                          </span>
                        )}
                      </div>
                      <p className="font-mono text-xs text-[#8E8A7F]">{cert.issuer}</p>
                    </div>
                    <span className="font-mono text-[11px] text-[#9C978B] whitespace-nowrap">
                      {cert.date}
                    </span>
                  </div>

                  <p className="text-sm text-[#A8A396] leading-relaxed mt-2.5">{cert.detail}</p>

                  {cert.link && (
                    <a
                      href={cert.link}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#D9A043] hover:underline mt-3"
                    >
                      Verify Credential <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
