"use client";

import { motion } from "framer-motion";
import { GitBranch, Server, ShieldCheck, Container, Cloud, TerminalSquare, ArrowRight } from "lucide-react";
import { SectionHeader } from "./SectionHeader";
import { profile } from "@/data/profile";
import { linuxToolbelt } from "@/data/skills";

export function DevOps() {
  const pipelineSteps = [
    { icon: <GitBranch className="w-4 h-4" />, label: "Git Push", sub: "main branch" },
    { icon: <TerminalSquare className="w-4 h-4" />, label: "GH Actions", sub: "ssh-action" },
    { icon: <Container className="w-4 h-4" />, label: "Docker", sub: "3-stage Alpine" },
    { icon: <Server className="w-4 h-4" />, label: "Amazon ECR", sub: "image registry" },
    { icon: <Cloud className="w-4 h-4" />, label: "AWS EC2", sub: "Compose :80" },
    { icon: <ShieldCheck className="w-4 h-4" />, label: "Verify", sub: "health & logs" },
  ];

  const opsHighlights = [
    {
      title: "Multi-Cloud Deployments",
      items: [
        "AWS EC2 (Ubuntu 24.04) with Security Groups, Python 3.12 venv & Gunicorn-ready Django",
        "GCP Compute Engine running Docker Compose (PostGIS 16 + Redis 7 with healthchecks)",
        "kOps multi-node Kubernetes cluster lab (us-east-1a, 2× t2.medium, S3 state store)",
      ],
    },
    {
      title: "Application Security Hardening",
      items: [
        "Open Redirect prevention via url_has_allowed_host_and_scheme in security_utils.py",
        "Closed order IDOR, removed UPI payment spoofing, & constant-time OTP checks",
        "Private KYC file caching (Cache-Control: private, no-store) & .gitignore secrets hygiene",
      ],
    },
  ];

  return (
    <section id="devops" className="py-24 relative">
      <div className="container mx-auto px-6 md:px-12 max-w-6xl">
        <SectionHeader
          index="05"
          eyebrow="Cloud, Ops & Security"
          title="Deployment & reliability"
          italicWord="in practice"
          description="From multi-stage Alpine images and kOps labs to Linux diagnostics and backend vulnerability fixes."
        />

        {/* Shipped CI/CD Pipeline */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.45 }}
          className="rounded-lg bg-[#121210] border border-[#262520] p-6 sm:p-8 mb-6"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
            <div>
              <h3 className="text-lg font-semibold text-[#F3EFE6]">
                Portfolio Delivery Pipeline
              </h3>
              <p className="font-mono text-[11px] text-[#8E8A7F] mt-0.5">
                Live workflow running this site · .github/workflows/deploy.yml + Dockerfile + compose.yaml
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] px-2.5 py-1 rounded bg-[#34C759]/10 border border-[#34C759]/30 text-[#7CE599]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#34C759]" />
              Live on EC2
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:flex lg:flex-row lg:items-stretch gap-3 lg:gap-1.5">
            {pipelineSteps.map((step, i) => (
              <div key={step.label} className="contents lg:flex lg:flex-1 lg:items-center lg:gap-1.5 min-w-0">
                <div className="w-full h-full p-4 rounded-md bg-[#171714] border border-[#2B2923] hover:border-[#D9A043]/40 transition-colors flex flex-col justify-between gap-2.5 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[#D9A043]">{step.icon}</span>
                    <span className="font-mono text-[10px] text-[#9C978B]">0{i + 1}</span>
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm font-medium text-[#F3EFE6] truncate">{step.label}</div>
                    <div className="font-mono text-[10px] text-[#9C978B] mt-0.5 truncate">{step.sub}</div>
                  </div>
                </div>
                {i < pipelineSteps.length - 1 && (
                  <ArrowRight
                    className="hidden lg:block w-3.5 h-3.5 text-[#7E796D] flex-shrink-0"
                    aria-hidden="true"
                  />
                )}
              </div>
            ))}
          </div>
        </motion.div>

        {/* Dual Ops / Security Breakdown */}
        <div className="grid md:grid-cols-2 gap-6 mb-6">
          {opsHighlights.map((block, idx) => (
            <motion.div
              key={block.title}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="rounded-lg bg-[#121210] border border-[#262520] p-6 sm:p-7 space-y-4"
            >
              <h3 className="text-lg font-semibold text-[#F3EFE6]">{block.title}</h3>
              <ul className="space-y-3">
                {block.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-[#B7B2A6] leading-relaxed"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#D9A043] mt-2 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Toolbelt & Currently Learning */}
        <div className="rounded-lg bg-[#121210] border border-[#262520] p-5 sm:p-6 grid lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 space-y-2.5">
            <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#9C978B]">
              Verified Practices &amp; Diagnostics
            </div>
            <div className="flex flex-wrap gap-1.5">
              {linuxToolbelt.map((tag) => (
                <span
                  key={tag}
                  className="font-mono text-[10.5px] px-2.5 py-1 rounded bg-[#181815] border border-[#2A2822] text-[#C9C3B6]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 lg:border-l lg:border-[#24231E] lg:pl-6 space-y-2.5">
            <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#D9A043]">
              Currently Learning
            </div>
            <div className="flex flex-wrap gap-1.5">
              {profile.currentlyLearning.map((item) => (
                <span
                  key={item}
                  className="font-mono text-[10.5px] px-2.5 py-1 rounded bg-[#D9A043]/[0.08] border border-[#D9A043]/30 text-[#E8C88B]"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
