import type { Metadata } from "next";
import { projects } from "@/data/projects";
import { profile } from "@/data/profile";
import { ProjectDiagram } from "@/components/ProjectDiagram";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";
import { GithubIcon as Github } from "@/components/Icons";

export async function generateStaticParams() {
  return projects.map((project) => ({
    id: project.id,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const project = projects.find((p) => p.id === id);
  if (!project) return { title: `Project Not Found — ${profile.name}` };
  return {
    title: `${project.title} — ${profile.name}`,
    description: project.description,
  };
}

export default async function ProjectPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  const currentIndex = projects.findIndex((p) => p.id === resolvedParams.id);

  if (currentIndex === -1) {
    notFound();
  }

  const project = projects[currentIndex];
  const prevProject = currentIndex > 0 ? projects[currentIndex - 1] : null;
  const nextProject = currentIndex < projects.length - 1 ? projects[currentIndex + 1] : null;

  return (
    <div className="pt-28 pb-24 min-h-screen">
      <div className="container mx-auto px-6 md:px-12 max-w-5xl">
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 font-mono text-xs text-[#9C978B] hover:text-[#D9A043] transition-colors mb-10"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to Projects
        </Link>

        {/* Header */}
        <div className="space-y-5 pb-10 border-b border-[#24231E]">
          <div className="flex flex-wrap items-center gap-3 font-mono text-[11px]">
            <span className="text-[#D9A043] uppercase tracking-[0.16em]">{project.category}</span>
            <span className="text-[#4B4840]">/</span>
            <span className="text-[#9C978B]">{project.role}</span>
            <span className="text-[#4B4840]">/</span>
            <span className="text-[#9C978B]">{project.year}</span>
          </div>

          <div>
            <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight text-[#F3EFE6]">
              {project.title}
            </h1>
            <p className="font-serif italic text-2xl sm:text-[1.75rem] text-[#D9A043] mt-1">
              {project.subtitle}
            </p>
          </div>

          <p className="text-base sm:text-lg text-[#B7B2A6] leading-relaxed max-w-3xl">
            {project.description}
          </p>

          <div className="flex flex-wrap gap-1.5 pt-1">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="font-mono text-[11px] px-2.5 py-1 rounded bg-[#161613] border border-[#2A2822] text-[#C9C3B6]"
              >
                {tech}
              </span>
            ))}
          </div>

          {(project.githubUrl || project.liveUrl) && (
            <div className="flex flex-wrap items-center gap-3 pt-2">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-[#161613] border border-[#2C2A24] hover:border-[#D9A043]/50 text-sm text-[#F3EFE6] transition-colors"
                >
                  <Github className="w-4 h-4" />
                  {project.repoLabel ?? "Source Code"}
                </a>
              )}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-[#F3EFE6] text-[#0B0B0A] hover:bg-[#D9A043] text-sm font-medium transition-colors"
                >
                  <ExternalLink className="w-4 h-4" />
                  Open Live Site
                </a>
              )}
            </div>
          )}
        </div>

        {/* Architecture Preview */}
        <div className="my-12 w-full">
          <ProjectDiagram diagram={project.diagram} />
        </div>

        {/* Case Study Body */}
        <div className="grid md:grid-cols-12 gap-10">
          <div className="md:col-span-8 space-y-8">
            {[
              { title: "The Problem", content: project.details.problem },
              { title: "The Solution", content: project.details.solution },
              { title: "Technical Challenges", content: project.details.challenges },
              { title: "Key Takeaways", content: project.details.learnings },
            ].map((section) => (
              <section key={section.title} className="space-y-2.5">
                <h2 className="text-xl font-semibold text-[#F3EFE6]">{section.title}</h2>
                <div className="p-5 sm:p-6 rounded-lg bg-[#121210] border border-[#262520] text-[#B7B2A6] text-sm sm:text-base leading-relaxed">
                  {section.content}
                </div>
              </section>
            ))}
          </div>

          <aside className="md:col-span-4 space-y-8">
            <section className="p-5 sm:p-6 rounded-lg bg-[#121210] border border-[#262520] space-y-4">
              <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-[#D9A043] pb-2 border-b border-[#22211C]">
                Key Deliverables
              </h3>
              <ul className="space-y-3">
                {project.details.keyFeatures.map((feature, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-[#B7B2A6] text-sm leading-relaxed">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#D9A043] mt-2 flex-shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="p-5 sm:p-6 rounded-lg bg-[#121210] border border-[#262520] space-y-3">
              <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-[#D9A043] pb-2 border-b border-[#22211C]">
                Architecture Summary
              </h3>
              <p className="text-[#B7B2A6] text-sm leading-relaxed">
                {project.details.architecture}
              </p>
            </section>
          </aside>
        </div>

        {/* Prev / Next Navigation */}
        <div className="mt-16 pt-8 border-t border-[#24231E] grid sm:grid-cols-2 gap-4">
          {prevProject ? (
            <Link
              href={`/projects/${prevProject.id}`}
              className="group p-5 rounded-lg bg-[#121210] border border-[#262520] hover:border-[#D9A043]/40 transition-colors"
            >
              <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#8E8A7F] flex items-center gap-1.5 mb-1">
                <ArrowLeft className="w-3 h-3" /> Previous
              </div>
              <div className="font-semibold text-[#F3EFE6] group-hover:text-[#D9A043] transition-colors">
                {prevProject.title}
              </div>
            </Link>
          ) : (
            <div />
          )}

          {nextProject && (
            <Link
              href={`/projects/${nextProject.id}`}
              className="group p-5 rounded-lg bg-[#121210] border border-[#262520] hover:border-[#D9A043]/40 transition-colors sm:text-right"
            >
              <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#8E8A7F] flex items-center sm:justify-end gap-1.5 mb-1">
                Next <ArrowRight className="w-3 h-3" />
              </div>
              <div className="font-semibold text-[#F3EFE6] group-hover:text-[#D9A043] transition-colors">
                {nextProject.title}
              </div>
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
