"use client";

import { useState, useEffect, useRef } from "react";
import { profile } from "@/data/profile";
import { skills } from "@/data/skills";
import { projects } from "@/data/projects";

const initialDemoSequence = [
  {
    cmd: "whoami",
    output: `${profile.name} — ${profile.role}\nMedowa Globals · CE Chengannur '26`,
  },
  {
    cmd: "stack --core",
    output: "Django, Next.js, PostGIS, Redis, Qdrant,\nOllama, n8n, Docker, AWS, GCP, kOps",
  },
];

const quickCommands = [
  { label: "help", cmd: "help" },
  { label: "exp", cmd: "experience" },
  { label: "skills", cmd: "skills" },
  { label: "projects", cmd: "projects" },
  { label: "resumes", cmd: "resumes" },
  { label: "contact", cmd: "contact" },
];

export function Terminal() {
  const [history, setHistory] = useState<Array<{ type: "cmd" | "out" | "hint"; text: string }>>([]);
  const [inputValue, setInputValue] = useState("");
  const [commandHistory, setCommandHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState<number>(-1);
  const [isInteractive, setIsInteractive] = useState(false);

  const [demoStep, setDemoStep] = useState(0);
  const [typingCharIndex, setTypingCharIndex] = useState(0);

  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop = scrollContainerRef.current.scrollHeight;
    }
  }, [history, demoStep]);

  useEffect(() => {
    if (demoStep >= initialDemoSequence.length) {
      if (!isInteractive) {
        const timeout = setTimeout(() => {
          setIsInteractive(true);
          setHistory((prev) => [
            ...prev,
            { type: "hint", text: "Shell ready — click a chip or type 'help'." },
          ]);
        }, 0);
        return () => clearTimeout(timeout);
      }
      return;
    }

    const currentItem = initialDemoSequence[demoStep];

    if (typingCharIndex < currentItem.cmd.length) {
      const timeout = setTimeout(() => {
        setTypingCharIndex((prev) => prev + 1);
      }, 55 + Math.random() * 30);
      return () => clearTimeout(timeout);
    } else {
      const timeout = setTimeout(() => {
        setHistory((prev) => [
          ...prev,
          { type: "cmd", text: currentItem.cmd },
          { type: "out", text: currentItem.output },
        ]);
        setDemoStep((prev) => prev + 1);
        setTypingCharIndex(0);
      }, 320);
      return () => clearTimeout(timeout);
    }
  }, [demoStep, typingCharIndex, isInteractive]);

  const handleCommand = (rawCmd: string) => {
    const trimmed = rawCmd.trim();
    const cmd = trimmed.toLowerCase();
    if (!cmd) return;

    setCommandHistory((prev) => [...prev, trimmed]);
    setHistoryIndex(-1);

    const newHistory: Array<{ type: "cmd" | "out" | "hint"; text: string }> = [
      ...history,
      { type: "cmd", text: trimmed },
    ];

    switch (cmd) {
      case "help":
      case "ls":
        newHistory.push({
          type: "out",
          text: [
            "whoami       Profile summary & role",
            "experience   Medowa Globals & Vinayaka Seals",
            "skills       All 10 technical skill groups",
            "projects     Shipped platforms & cloud labs",
            "certs        Certifications & training",
            "resumes      3 role-tailored PDF resumes",
            "learning     Current learning roadmap",
            "contact      Email, GitHub & LinkedIn",
            "clear        Clear terminal output",
          ].join("\n"),
        });
        break;

      case "whoami":
        newHistory.push({
          type: "out",
          text: `${profile.name}\n${profile.role}\nLocation: ${profile.contact.location}\nDegree: B.Tech CSE (7.49 CGPA), College of Engineering Chengannur`,
        });
        break;

      case "stack --core":
        newHistory.push({
          type: "out",
          text: "Django · Next.js · PostGIS · Redis · Qdrant · Ollama · n8n · Docker · AWS · GCP · kOps",
        });
        break;

      case "experience":
      case "exp":
        newHistory.push({
          type: "out",
          text: profile.experience
            .map((e) => `• ${e.role} @ ${e.company} (${e.duration})\n  ${e.summary}`)
            .join("\n\n"),
        });
        break;

      case "skills":
        newHistory.push({
          type: "out",
          text: skills.map((s) => `[${s.code}] ${s.category}: ${s.items.slice(0, 6).join(", ")}`).join("\n"),
        });
        break;

      case "projects":
        newHistory.push({
          type: "out",
          text: projects.map((p) => `• ${p.title} — ${p.category} (${p.year})`).join("\n"),
        });
        break;

      case "certs":
        newHistory.push({
          type: "out",
          text: profile.certifications
            .map((c) => `• ${c.name} — ${c.issuer} (${c.date})`)
            .join("\n"),
        });
        break;

      case "resumes":
        newHistory.push({
          type: "out",
          text: profile.resumes.map((r) => `• ${r.shortLabel}: ${r.href}`).join("\n"),
        });
        break;

      case "learning":
        newHistory.push({
          type: "out",
          text: `Currently learning:\n${profile.currentlyLearning.map((i) => `  → ${i}`).join("\n")}`,
        });
        break;

      case "contact":
        newHistory.push({
          type: "out",
          text: `Email:    ${profile.contact.email}\nGitHub:   ${profile.contact.github}\nLinkedIn: ${profile.contact.linkedin}\nLive:     ${profile.contact.portfolioUrl}`,
        });
        break;

      case "clear":
        setHistory([]);
        setInputValue("");
        return;

      case "sudo":
        newHistory.push({
          type: "out",
          text: "kiran is not in the sudoers file — least privilege enforced.",
        });
        break;

      default:
        newHistory.push({
          type: "out",
          text: `command not found: ${trimmed}. Type 'help' to list commands.`,
        });
        break;
    }

    setHistory(newHistory);
    setInputValue("");
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleCommand(inputValue);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (commandHistory.length === 0) return;
      const nextIndex = historyIndex === -1 ? commandHistory.length - 1 : Math.max(0, historyIndex - 1);
      setHistoryIndex(nextIndex);
      setInputValue(commandHistory[nextIndex]);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIndex === -1) return;
      const nextIndex = historyIndex + 1;
      if (nextIndex >= commandHistory.length) {
        setHistoryIndex(-1);
        setInputValue("");
      } else {
        setHistoryIndex(nextIndex);
        setInputValue(commandHistory[nextIndex]);
      }
    }
  };

  const focusInput = () => {
    if (isInteractive) {
      inputRef.current?.focus();
    }
  };

  return (
    <div
      onClick={focusInput}
      className="w-full max-w-lg rounded-lg overflow-hidden border border-[#2C2A24] bg-[#10100E] shadow-2xl shadow-black/50 font-mono text-xs cursor-text"
    >
      {/* Top Bar */}
      <div className="flex items-center justify-between px-4 py-2.5 border-b border-[#24231E] bg-[#151512] select-none">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-[#3A3830]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#3A3830]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#D9A043]/80" />
        </div>
        <div className="text-[11px] text-[#9C978B]">kiran@portfolio:~</div>
        <div className="text-[10px] uppercase tracking-[0.14em] text-[#D9A043]">
          {isInteractive ? "ready" : "boot"}
        </div>
      </div>

      {/* Output Area */}
      <div
        ref={scrollContainerRef}
        className="p-4 h-[296px] overflow-y-auto flex flex-col gap-2.5 terminal-scroll"
      >
        {history.map((item, i) => (
          <div key={i} className="flex flex-col gap-1">
            {item.type === "cmd" ? (
              <div className="flex items-center gap-2 text-[#F3EFE6]">
                <span className="text-[#D9A043] select-none">$</span>
                <span>{item.text}</span>
              </div>
            ) : item.type === "hint" ? (
              <div className="text-[#8E8A7F] text-[11px] pt-1 select-none">{item.text}</div>
            ) : (
              <div className="text-[#C9C3B6] whitespace-pre-wrap pl-3 border-l border-[#302E28] ml-1 leading-relaxed text-[11.5px]">
                {item.text}
              </div>
            )}
          </div>
        ))}

        {!isInteractive && demoStep < initialDemoSequence.length && (
          <div className="flex items-center gap-2 text-[#F3EFE6]">
            <span className="text-[#D9A043] select-none">$</span>
            <span>{initialDemoSequence[demoStep].cmd.substring(0, typingCharIndex)}</span>
            <span className="w-1.5 h-3.5 bg-[#D9A043] inline-block animate-pulse" />
          </div>
        )}

        {isInteractive && (
          <div className="flex items-center gap-2 text-[#F3EFE6] mt-0.5">
            <span className="text-[#D9A043] select-none">$</span>
            <input
              id="terminal-command-input"
              name="command"
              ref={inputRef}
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="type a command..."
              aria-label="Portfolio interactive terminal command input"
              className="flex-1 bg-transparent text-[#F3EFE6] focus:outline-none placeholder:text-[#5B5850] caret-[#D9A043]"
              autoComplete="off"
              spellCheck="false"
            />
          </div>
        )}
      </div>

      {/* Quick Command Bar */}
      <div className="px-3 py-2 border-t border-[#201F1B] bg-[#131310] flex flex-wrap items-center gap-1.5">
        {quickCommands.map((qc) => (
          <button
            key={qc.label}
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              if (!isInteractive) {
                setDemoStep(initialDemoSequence.length);
                setIsInteractive(true);
              }
              handleCommand(qc.cmd);
            }}
            className="text-[10px] px-2 py-0.5 rounded bg-[#1B1A16] border border-[#2A2822] text-[#A8A396] hover:text-[#D9A043] hover:border-[#D9A043]/40 transition-colors cursor-pointer"
          >
            {qc.label}
          </button>
        ))}
      </div>
    </div>
  );
}
