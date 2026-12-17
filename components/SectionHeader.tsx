"use client";

import { motion } from "framer-motion";

interface SectionHeaderProps {
  index: string;
  eyebrow: string;
  title: string;
  italicWord?: string;
  description?: string;
  rightSlot?: React.ReactNode;
}

export function SectionHeader({
  index,
  eyebrow,
  title,
  italicWord,
  description,
  rightSlot,
}: SectionHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.45 }}
      className="mb-14 pb-6 border-b border-[#24231E] flex flex-col md:flex-row md:items-end justify-between gap-6"
    >
      <div className="max-w-2xl">
        <div className="flex items-center gap-3 mb-3">
          <span className="font-mono text-xs text-[#D9A043]">{index}</span>
          <span className="h-px w-6 bg-[#3A3830]" />
          <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#9C978B]">
            {eyebrow}
          </span>
        </div>
        <h2 className="text-3xl sm:text-4xl md:text-[2.75rem] font-semibold tracking-tight leading-[1.08] text-[#F3EFE6]">
          {title}{" "}
          {italicWord && (
            <span className="font-serif italic font-normal text-[#D9A043] tracking-normal whitespace-nowrap">
              {italicWord}
            </span>
          )}
        </h2>
        {description && (
          <p className="text-[#9C978B] text-base sm:text-lg mt-3 leading-relaxed">
            {description}
          </p>
        )}
      </div>

      {rightSlot && <div className="flex-shrink-0">{rightSlot}</div>}
    </motion.div>
  );
}

