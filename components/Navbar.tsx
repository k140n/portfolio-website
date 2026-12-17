"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, FileText, ArrowUpRight } from "lucide-react";
import { GithubIcon as Github, LinkedinIcon as Linkedin } from "@/components/Icons";
import { ResumeDropdown } from "./ResumeDropdown";
import { profile } from "@/data/profile";

const navLinks = [
  { name: "About", href: "/#about" },
  { name: "Skills", href: "/#skills" },
  { name: "Projects", href: "/#projects" },
  { name: "Experience", href: "/#experience" },
  { name: "Cloud", href: "/#devops" },
  { name: "Education", href: "/#education" },
  { name: "Contact", href: "/#contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 32);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#0B0B0A]/90 backdrop-blur-md border-b border-[#24231E] py-3"
          : "bg-transparent py-5 border-b border-transparent"
      }`}
    >
      <div className="container mx-auto px-6 md:px-12 max-w-6xl flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2.5 group flex-shrink-0">
          <div className="w-8 h-8 rounded-md bg-[#F3EFE6] group-hover:bg-[#D9A043] transition-colors flex items-center justify-center">
            <span className="font-mono text-xs font-semibold text-[#0B0B0A]">KP</span>
          </div>
          <span className="text-sm sm:text-base font-semibold tracking-tight text-[#F3EFE6]">
            {profile.name}
            <span className="text-[#D9A043]">.</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-6 text-[13px] font-medium">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-[#9C978B] hover:text-[#F3EFE6] transition-colors"
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden md:flex items-center gap-3 flex-shrink-0">
          <a
            href={profile.contact.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="text-[#9C978B] hover:text-[#F3EFE6] transition-colors p-1.5"
          >
            <Github className="w-4 h-4" />
          </a>
          <a
            href={profile.contact.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="text-[#9C978B] hover:text-[#F3EFE6] transition-colors p-1.5"
          >
            <Linkedin className="w-4 h-4" />
          </a>
          <ResumeDropdown variant="compact" align="right" label="Resumes" />
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          className="md:hidden text-[#F3EFE6] p-1.5 rounded-md border border-[#2A2822] bg-[#141411]"
          aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          onClick={() => setMobileMenuOpen((prev) => !prev)}
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="absolute top-full left-0 w-full min-h-[calc(100dvh-100%)] bg-[#0B0B0A] overflow-y-auto md:hidden"
          >
            <div className="px-6 py-6 flex flex-col gap-3">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-[#F3EFE6] text-base font-medium py-1.5 border-b border-[#1E1D18]"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.name}
                </Link>
              ))}

              <div className="pt-3 space-y-2">
                <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#8E8A7F]">
                  Tailored Resumes
                </div>
                {profile.resumes.map((r) => (
                  <a
                    key={r.id}
                    href={r.href}
                    target="_blank"
                    rel="noreferrer"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center justify-between px-3 py-2.5 rounded-md bg-[#161613] border border-[#282721] text-sm text-[#F3EFE6]"
                  >
                    <span className="inline-flex items-center gap-2">
                      <FileText className="w-3.5 h-3.5 text-[#D9A043]" />
                      {r.shortLabel}
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#8E8A7F]" />
                  </a>
                ))}
              </div>

              <div className="flex items-center gap-4 pt-3">
                <a
                  href={profile.contact.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-[#9C978B] hover:text-[#F3EFE6]"
                >
                  <Github className="w-4 h-4" /> GitHub
                </a>
                <a
                  href={profile.contact.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-[#9C978B] hover:text-[#F3EFE6]"
                >
                  <Linkedin className="w-4 h-4" /> LinkedIn
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
