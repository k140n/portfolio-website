import Link from "next/link";
import { profile } from "@/data/profile";

export function Footer() {
  return (
    <footer className="border-t border-[#24231E] py-12 bg-[#0A0A09]">
      <div className="container mx-auto px-6 md:px-12 max-w-6xl">
        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-8 pb-10 border-b border-[#1D1C18]">
          <div className="sm:col-span-2 space-y-3">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-md bg-[#F3EFE6] flex items-center justify-center">
                <span className="font-mono text-[11px] font-semibold text-[#0B0B0A]">KP</span>
              </div>
              <span className="text-base font-semibold tracking-tight text-[#F3EFE6]">
                {profile.name}
                <span className="text-[#D9A043]">.</span>
              </span>
            </Link>
            <p className="text-sm text-[#8E8A7F] max-w-md leading-relaxed">
              {profile.role} based in {profile.contact.location}. Self-hosted in Docker on AWS EC2
              with automated GitHub Actions deployment.
            </p>
          </div>

          <div className="space-y-3">
            <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#9C978B]">
              Navigation
            </div>
            <div className="flex flex-col gap-2 text-sm text-[#C9C3B6]">
              <Link href="/#about" className="hover:text-[#D9A043] transition-colors w-fit">About</Link>
              <Link href="/#skills" className="hover:text-[#D9A043] transition-colors w-fit">Skills</Link>
              <Link href="/#projects" className="hover:text-[#D9A043] transition-colors w-fit">Projects</Link>
              <Link href="/#experience" className="hover:text-[#D9A043] transition-colors w-fit">Experience</Link>
              <Link href="/#devops" className="hover:text-[#D9A043] transition-colors w-fit">Cloud &amp; Ops</Link>
              <Link href="/#education" className="hover:text-[#D9A043] transition-colors w-fit">Education</Link>
              <Link href="/#contact" className="hover:text-[#D9A043] transition-colors w-fit">Contact</Link>
            </div>
          </div>

          <div className="space-y-3">
            <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#8E8A7F]">
              Resumes &amp; Links
            </div>
            <div className="flex flex-col gap-2 text-sm text-[#C9C3B6]">
              {profile.resumes.map((r) => (
                <a
                  key={r.id}
                  href={r.href}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#D9A043] transition-colors w-fit"
                >
                  {r.shortLabel} PDF
                </a>
              ))}
              <a
                href={profile.contact.github}
                target="_blank"
                rel="noreferrer"
                className="hover:text-[#D9A043] transition-colors w-fit"
              >
                GitHub
              </a>
              <a
                href={profile.contact.linkedin}
                target="_blank"
                rel="noreferrer"
                className="hover:text-[#D9A043] transition-colors w-fit"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-left font-mono text-[11px] text-[#8E8A7F]">
          <span>© 2026 {profile.name}. All rights reserved.</span>
          <span>Next.js 16 · TypeScript · Docker · AWS EC2</span>
        </div>
      </div>
    </footer>
  );
}
