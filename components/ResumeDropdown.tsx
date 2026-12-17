"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, FileText, ArrowUpRight } from "lucide-react";
import { profile } from "@/data/profile";

interface ResumeDropdownProps {
  variant?: "solid" | "outline" | "compact";
  align?: "left" | "right";
  direction?: "down" | "up";
  label?: string;
  className?: string;
}

export function ResumeDropdown({
  variant = "outline",
  align = "right",
  direction = "down",
  label = "Resumes",
  className = "",
}: ResumeDropdownProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleKey);
    };
  }, []);

  const buttonClasses =
    variant === "solid"
      ? "px-4 py-2 bg-[#F3EFE6] text-[#0B0B0A] hover:bg-[#D9A043] hover:text-[#0B0B0A] text-sm font-medium rounded-md"
      : variant === "compact"
        ? "px-3.5 py-2 bg-[#F3EFE6] text-[#0B0B0A] hover:bg-[#D9A043] text-xs font-medium rounded-md"
        : "px-5 py-3 border border-[#302E28] bg-[#121210] hover:border-[#D9A043]/60 hover:bg-[#191916] text-[#F3EFE6] text-sm font-medium rounded-md";

  return (
    <div ref={containerRef} className={`relative inline-block ${className}`}>
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-haspopup="menu"
        className={`inline-flex items-center gap-2 transition-colors cursor-pointer ${buttonClasses}`}
      >
        <FileText className="w-4 h-4" />
        <span>{label}</span>
        <ChevronDown
          className={`w-3.5 h-3.5 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: direction === "up" ? -6 : 6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: direction === "up" ? -6 : 6, scale: 0.98 }}
            transition={{ duration: 0.16, ease: "easeOut" }}
            role="menu"
            className={`absolute ${
              direction === "up" ? "bottom-full mb-2" : "top-full mt-2"
            } w-72 sm:w-80 rounded-lg bg-[#141411] border border-[#2D2B25] shadow-2xl shadow-black/60 z-50 overflow-hidden ${
              align === "left" ? "left-0" : "right-0"
            }`}
          >
            <div className="px-3.5 py-2.5 border-b border-[#24231E] flex items-center justify-between">
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#9C978B]">
                Tailored CVs · PDF
              </span>
              <span className="font-mono text-[10px] text-[#D9A043]">3 tracks</span>
            </div>
            <div className="p-1.5 space-y-1">
              {profile.resumes.map((resume) => (
                <a
                  key={resume.id}
                  href={resume.href}
                  target="_blank"
                  rel="noreferrer"
                  role="menuitem"
                  onClick={() => setOpen(false)}
                  className="group flex items-start justify-between gap-3 p-2.5 rounded-md hover:bg-[#1E1D19] transition-colors"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium text-[#F3EFE6] group-hover:text-[#D9A043] transition-colors">
                        {resume.label}
                      </span>
                    </div>
                    <p className="text-[11px] text-[#9C978B] leading-snug mt-0.5">
                      {resume.description}
                    </p>
                    <span className="inline-block font-mono text-[10px] text-[#6F6B61] mt-1">
                      Updated {resume.updated}
                    </span>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[#6F6B61] group-hover:text-[#D9A043] transition-colors flex-shrink-0 mt-0.5" />
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

