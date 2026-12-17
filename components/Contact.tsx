"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, MapPin, Copy, Check, ArrowUpRight, FileText, Send } from "lucide-react";
import { GithubIcon as Github, LinkedinIcon as Linkedin } from "@/components/Icons";
import { profile } from "@/data/profile";
import { SectionHeader } from "./SectionHeader";

export function Contact() {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback if clipboard API unavailable
      window.location.href = `mailto:${profile.contact.email}`;
    }
  };

  const handleComposeSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const mailSubject = encodeURIComponent(
      subject.trim() || `Portfolio Inquiry from ${name.trim() || "Visitor"}`
    );
    const mailBody = encodeURIComponent(
      `${message.trim()}\n\n— ${name.trim() || "Sent via portfolio"}`
    );
    window.location.href = `mailto:${profile.contact.email}?subject=${mailSubject}&body=${mailBody}`;
  };

  return (
    <section id="contact" className="py-24 relative">
      <div className="container mx-auto px-6 md:px-12 max-w-6xl">
        <SectionHeader
          index="07"
          eyebrow="Contact & Resumes"
          title="Let’s build something"
          italicWord="dependable"
          description="Available for entry-level Software / Full-Stack, AI/ML & Automation, and DevOps / Cloud opportunities."
        />

        {/* 3 Role-Tailored Resume Download Cards */}
        <div className="grid md:grid-cols-3 gap-4 mb-10">
          {profile.resumes.map((resume) => (
            <a
              key={resume.id}
              href={resume.href}
              target="_blank"
              rel="noreferrer"
              className="group p-5 rounded-lg bg-[#121210] border border-[#262520] hover:border-[#D9A043]/50 transition-colors flex flex-col justify-between gap-4"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#D9A043]">
                    <FileText className="w-3.5 h-3.5" />
                    PDF · {resume.updated}
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-[#6E6A60] group-hover:text-[#D9A043] transition-colors" />
                </div>
                <h3 className="text-base font-semibold text-[#F3EFE6] group-hover:text-white">
                  {resume.label}
                </h3>
                <p className="text-xs text-[#9C978B] leading-relaxed">{resume.description}</p>
              </div>
              <span className="font-mono text-[11px] text-[#C9C3B6] group-hover:text-[#D9A043] transition-colors">
                Download tailored CV →
              </span>
            </a>
          ))}
        </div>

        <div className="grid lg:grid-cols-12 gap-8">
          {/* Direct Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-5 p-6 sm:p-8 rounded-lg bg-[#121210] border border-[#262520] flex flex-col justify-between gap-8"
          >
            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-semibold text-[#F3EFE6]">Direct Channels</h3>
                <p className="text-sm text-[#9C978B] mt-1">
                  Fastest response via email or LinkedIn.
                </p>
              </div>

              <div className="space-y-4">
                <div className="p-4 rounded-md bg-[#171714] border border-[#2B2923] flex items-center justify-between gap-3">
                  <a
                    href={`mailto:${profile.contact.email}`}
                    className="flex items-center gap-3 min-w-0 group"
                  >
                    <Mail className="w-4 h-4 text-[#D9A043] flex-shrink-0" />
                    <div className="min-w-0">
                      <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#8E8A7F]">
                        Email
                      </div>
                      <div className="text-sm text-[#F3EFE6] group-hover:text-[#D9A043] transition-colors truncate">
                        {profile.contact.email}
                      </div>
                    </div>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex items-center gap-1 font-mono text-[10px] px-2.5 py-1.5 rounded bg-[#22211C] hover:bg-[#2E2C25] text-[#D9D4C8] transition-colors cursor-pointer flex-shrink-0"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3 h-3 text-[#34C759]" /> Copied
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3" /> Copy
                      </>
                    )}
                  </button>
                </div>

                <div className="p-4 rounded-md bg-[#171714] border border-[#2B2923] flex items-center gap-3">
                  <MapPin className="w-4 h-4 text-[#D9A043] flex-shrink-0" />
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#8E8A7F]">
                      Location
                    </div>
                    <div className="text-sm text-[#F3EFE6]">{profile.contact.location}</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-[#22211C] flex flex-wrap gap-3">
              <a
                href={profile.contact.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-[#181815] border border-[#2C2A24] text-sm text-[#D9D4C8] hover:text-[#F3EFE6] hover:border-[#D9A043]/40 transition-colors"
              >
                <Github className="w-4 h-4" />
                GitHub
              </a>
              <a
                href={profile.contact.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-[#181815] border border-[#2C2A24] text-sm text-[#D9D4C8] hover:text-[#F3EFE6] hover:border-[#D9A043]/40 transition-colors"
              >
                <Linkedin className="w-4 h-4" />
                LinkedIn
              </a>
            </div>
          </motion.div>

          {/* Mailto Composer */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.08 }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleComposeSubmit}
              className="p-6 sm:p-8 rounded-lg bg-[#121210] border border-[#262520] space-y-5 h-full flex flex-col"
            >
              <div>
                <h3 className="text-xl font-semibold text-[#F3EFE6]">Send a Message</h3>
                <p className="text-xs font-mono text-[#8E8A7F] mt-1">
                  Opens your default email client pre-addressed to {profile.contact.email}.
                </p>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-name" className="block font-mono text-[10px] uppercase tracking-[0.14em] text-[#9C978B] mb-2">
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Alex Nair"
                    className="w-full px-3.5 py-2.5 bg-[#0D0D0B] border border-[#2A2822] rounded-md text-sm text-[#F3EFE6] placeholder:text-[#5B5850] focus:outline-none focus:border-[#D9A043]/60 transition-colors"
                  />
                </div>
                <div>
                  <label htmlFor="contact-subject" className="block font-mono text-[10px] uppercase tracking-[0.14em] text-[#9C978B] mb-2">
                    Subject / Role
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="Junior DevOps / Full-Stack Role"
                    className="w-full px-3.5 py-2.5 bg-[#0D0D0B] border border-[#2A2822] rounded-md text-sm text-[#F3EFE6] placeholder:text-[#5B5850] focus:outline-none focus:border-[#D9A043]/60 transition-colors"
                  />
                </div>
              </div>

              <div className="flex-1 flex flex-col">
                <label htmlFor="contact-message" className="block font-mono text-[10px] uppercase tracking-[0.14em] text-[#9C978B] mb-2">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about the team, role, or project..."
                  className="w-full flex-1 px-3.5 py-2.5 bg-[#0D0D0B] border border-[#2A2822] rounded-md text-sm text-[#F3EFE6] placeholder:text-[#5B5850] focus:outline-none focus:border-[#D9A043]/60 transition-colors resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-[#F3EFE6] text-[#0B0B0A] hover:bg-[#D9A043] rounded-md text-sm font-medium inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                Open in Email Client
                <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
