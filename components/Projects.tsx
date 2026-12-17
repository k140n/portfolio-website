"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { GithubIcon as Github } from "@/components/Icons";
import Link from "next/link";
import { projects, secondaryRepos, type ProjectCategory } from "@/data/projects";
import { ProjectDiagram } from "./ProjectDiagram";
import { SectionHeader } from "./SectionHeader";

const categories: ProjectCategory[] = ["All", "DevOps & Cloud", "AI / ML", "Full-Stack"];

export function Projects() {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>("All");

  const filtered =
    selectedCategory === "All"
      ? projects
      : projects
          .filter(
            (p) => p.category === selectedCategory || p.tags.includes(selectedCategory)
          )
          .sort((a, b) => {
            const aPrimary = a.category === selectedCategory ? 0 : 1;
            const bPrimary = b.category === selectedCategory ? 0 : 1;
            return aPrimary - bPrimary;
          });

  return (
    <section id="projects" className="py-24 relative">
      <div className="container mx-auto px-6 md:px-12 max-w-6xl">
        <SectionHeader
          index="03"
          eyebrow="Selected Work"
          title="Shipped systems &"
          italicWord="case studies"
          description="Production-style applications, multi-cloud infrastructure labs, and containerized AI automation workflows."
          rightSlot={
            <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Filter projects by domain">
              {categories.map((cat) => {
                const active = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedCategory(cat)}
                    className={`font-mono text-[10.5px] sm:text-[11px] px-2.5 sm:px-3 py-1.5 rounded-md border transition-colors cursor-pointer whitespace-nowrap ${
                      active
                        ? "bg-[#F3EFE6] text-[#0B0B0A] border-[#F3EFE6] font-medium"
                        : "bg-[#141411] text-[#9C978B] border-[#292822] hover:text-[#F3EFE6] hover:border-[#3E3C33]"
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          }
        />

        <div className="space-y-6">
          {filtered.map((project, index) => (
            <motion.article
              key={project.id}
              layout
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.04, duration: 0.4 }}
              className="group grid lg:grid-cols-12 gap-6 lg:gap-8 items-stretch rounded-lg p-5 sm:p-6 bg-[#121210] border border-[#262520] hover:border-[#3A372F] transition-colors overflow-hidden min-w-0"
            >
              {/* Topology Visual */}
              <div className={`lg:col-span-6 min-w-0 ${index % 2 === 1 ? "lg:order-2" : ""}`}>
                <ProjectDiagram diagram={project.diagram} />
              </div>

              {/* Project Details */}
              <div className={`lg:col-span-6 min-w-0 flex flex-col justify-between gap-5 ${index % 2 === 1 ? "lg:order-1" : ""}`}>
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]">
                    <span className="text-[#D9A043] uppercase tracking-[0.14em]">
                      {project.category}
                    </span>
                    <span className="text-[#8E8A7F]">{project.year}</span>
                  </div>

                  <div>
                    <h3 className="text-2xl sm:text-[1.75rem] font-semibold tracking-tight text-[#F3EFE6] group-hover:text-white">
                      {project.title}
                    </h3>
                    <p className="font-mono text-xs text-[#8E8A7F] mt-1">{project.subtitle}</p>
                  </div>

                  <p className="text-sm sm:text-base text-[#A8A396] leading-relaxed">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="font-mono text-[10.5px] px-2 py-0.5 rounded bg-[#191916] border border-[#2A2822] text-[#C9C3B6]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-3 border-t border-[#201F1B]">
                  <Link
                    href={`/projects/${project.id}`}
                    className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#F3EFE6] text-[#0B0B0A] rounded-md text-xs font-medium hover:bg-[#D9A043] transition-colors"
                  >
                    Case Study
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>

                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-[#181815] border border-[#2C2A24] text-xs text-[#C9C3B6] hover:text-[#F3EFE6] hover:border-[#4A473E] transition-colors"
                    >
                      <Github className="w-3.5 h-3.5" />
                      <span>{project.repoLabel ?? "Source"}</span>
                    </a>
                  )}

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-[#D9A043]/10 border border-[#D9A043]/35 text-xs text-[#E8C88B] hover:bg-[#D9A043]/20 transition-colors"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      <span>Live</span>
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Secondary Open-Source Repos Strip */}
        <div className="mt-10 pt-8 border-t border-[#24231E]">
          <div className="flex items-center justify-between mb-4">
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#8E8A7F]">
              More Repositories on GitHub
            </span>
            <a
              href="https://github.com/k140n"
              target="_blank"
              rel="noreferrer"
              className="font-mono text-[11px] text-[#D9A043] hover:underline inline-flex items-center gap-1"
            >
              github.com/k140n <ArrowUpRight className="w-3 h-3" />
            </a>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            {secondaryRepos.map((repo) => (
              <a
                key={repo.name}
                href={repo.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="group p-5 rounded-lg bg-[#121210] border border-[#262520] hover:border-[#D9A043]/40 transition-colors flex flex-col justify-between gap-3"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <h4 className="font-semibold text-[#F3EFE6] group-hover:text-[#D9A043] transition-colors">
                      {repo.name}
                    </h4>
                    <ArrowUpRight className="w-4 h-4 text-[#6F6B61] group-hover:text-[#D9A043] transition-colors" />
                  </div>
                  <p className="text-sm text-[#9C978B] leading-relaxed">{repo.description}</p>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {repo.stack.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono text-[10px] px-2 py-0.5 rounded bg-[#181815] border border-[#282721] text-[#9C978B]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
