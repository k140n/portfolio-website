import { ArrowRight, ArrowDown } from "lucide-react";
import type { ProjectDiagramKey } from "@/data/projects";

interface NodeBoxProps {
  label: string;
  sub?: string;
  accent?: boolean;
  className?: string;
}

function NodeBox({ label, sub, accent = false, className = "" }: NodeBoxProps) {
  return (
    <div
      className={`min-w-0 rounded-md px-2.5 py-2 border text-left ${
        accent
          ? "bg-[#D9A043]/10 border-[#D9A043]/45 text-[#F3EFE6]"
          : "bg-[#171714] border-[#2C2A24] text-[#F3EFE6]"
      } ${className}`}
    >
      <div className="font-mono text-[11px] font-medium leading-tight tracking-tight break-words">
        {label}
      </div>
      {sub && (
        <div
          className={`font-mono text-[10px] leading-snug mt-0.5 break-words ${
            accent ? "text-[#E5C17B]" : "text-[#9C978B]"
          }`}
        >
          {sub}
        </div>
      )}
    </div>
  );
}

function FlowArrow() {
  return (
    <>
      <ArrowRight className="hidden sm:block w-3.5 h-3.5 text-[#7E796D] flex-shrink-0" aria-hidden="true" />
      <ArrowDown className="sm:hidden w-3.5 h-3.5 text-[#7E796D] mx-auto my-0.5 flex-shrink-0" aria-hidden="true" />
    </>
  );
}

function FrameChrome({
  title,
  badge,
  children,
}: {
  title: string;
  badge: string;
  children: React.ReactNode;
}) {
  return (
    <div className="relative w-full h-full min-h-[220px] min-w-0 rounded-lg bg-[#0F0F0D] border border-[#262520] overflow-hidden flex flex-col justify-between p-4 sm:p-5 bg-dots-subtle">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#22211C] relative z-10 min-w-0">
        <div className="flex items-center gap-2 min-w-0">
          <span className="w-1.5 h-1.5 rounded-full bg-[#D9A043] flex-shrink-0" />
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#A8A396] truncate">
            {title}
          </span>
        </div>
        <span className="font-mono text-[10px] px-2 py-0.5 rounded border border-[#2E2C26] bg-[#161613] text-[#C9C3B6] whitespace-nowrap flex-shrink-0">
          {badge}
        </span>
      </div>

      <div className="relative z-10 my-auto py-3 min-w-0">{children}</div>

      <div className="flex items-center justify-between gap-2 pt-2.5 border-t border-[#1E1D19] font-mono text-[10px] text-[#8E8A7F] relative z-10">
        <span>system.topology</span>
        <span>verified build</span>
      </div>
    </div>
  );
}

export function ProjectDiagram({ diagram }: { diagram: ProjectDiagramKey }) {
  switch (diagram) {
    case "keranivas":
      return (
        <FrameChrome title="keranivas / gcp vm" badge="Docker Compose">
          <div className="flex flex-col gap-2.5">
            <div className="flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-2">
              <NodeBox label="Next.js 16" sub="EN · ML · HI" accent className="flex-1" />
              <FlowArrow />
              <NodeBox label="Django 5.1" sub="DRF + GeoDjango" className="flex-1" />
            </div>
            <div className="flex justify-center sm:justify-end sm:pr-12">
              <ArrowDown className="w-3.5 h-3.5 text-[#7E796D]" aria-hidden="true" />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <NodeBox label="PostGIS 16" sub=":5433 · pg_isready" />
              <NodeBox label="Redis 7" sub="alpine · ping ok" />
            </div>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {["volumes", "restart policy", "KYC review", "sponsored ads"].map((t) => (
                <span
                  key={t}
                  className="font-mono text-[10px] px-2 py-0.5 rounded bg-[#161613] border border-[#25241F] text-[#9C978B]"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </FrameChrome>
      );

    case "ruralconnect":
      return (
        <FrameChrome title="ruralconnect / aws ec2" badge="Ubuntu 24.04">
          <div className="flex flex-col gap-2.5">
            <div className="flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-2">
              <NodeBox label="Security Grp" sub="22 · 80 · 8000" className="flex-1" />
              <FlowArrow />
              <NodeBox label="Django 5.2" sub="py3.12 · Gunicorn" accent className="flex-1" />
              <FlowArrow />
              <NodeBox label="PostgreSQL" sub="pg_roles · 15+" className="flex-1" />
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
              <NodeBox label="OAuth 2.0" sub="Google" />
              <NodeBox label="Razorpay" sub="Payments" />
              <NodeBox label="Shiprocket" sub="Couriers" />
              <NodeBox label="DIGIPIN" sub="GPS Pin" />
            </div>
            <div className="rounded border border-[#D9A043]/30 bg-[#D9A043]/[0.07] px-2.5 py-1.5 font-mono text-[10px] text-[#E6C584] leading-snug">
              hardened: Open Redirect · IDOR · OTP timing · KYC cache
            </div>
          </div>
        </FrameChrome>
      );

    case "vinayaka":
      return (
        <FrameChrome title="vinayaka seals / erp" badge="Local RAG">
          <div className="flex flex-col gap-2.5">
            <div className="flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-2">
              <NodeBox label="ERP Core" sub="Django · Team 4" className="flex-1" />
              <FlowArrow />
              <NodeBox label="Validator" sub="Prompt + Filter" accent className="flex-1" />
              <FlowArrow />
              <NodeBox label="Local LLMs" sub="Ollama · HF" className="flex-1" />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              <NodeBox label="Qdrant" sub="Vector Search" />
              <NodeBox label="PostgreSQL" sub="Orders & Logs" />
              <NodeBox label="Redis" sub="Response Cache" />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 px-2.5 py-1.5 rounded bg-[#161613] border border-[#25241F] font-mono text-[10px] text-[#9C978B]">
              <span>docker-compose network</span>
              <span className="text-[#E5C17B]">py logging scripts</span>
            </div>
          </div>
        </FrameChrome>
      );

    case "kops-cluster":
      return (
        <FrameChrome title="kubernetes / us-east-1a" badge="kOps + S3">
          <div className="flex flex-col gap-2.5">
            <div className="flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-2">
              <NodeBox label="kOps CLI" sub="create · edit ig" accent className="flex-1" />
              <FlowArrow />
              <NodeBox label="Amazon S3" sub="remote state store" className="flex-1" />
            </div>
            <div className="flex justify-center">
              <ArrowDown className="w-3.5 h-3.5 text-[#7E796D]" aria-hidden="true" />
            </div>
            <div className="rounded border border-[#2B2923] bg-[#141411] p-2.5">
              <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#9C978B] mb-2">
                Auto Scaling Group · 2× t2.medium
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <NodeBox label="control-plane" sub="etcd · apiserver" />
                <NodeBox label="worker-node" sub="kubelet · pods" />
              </div>
            </div>
          </div>
        </FrameChrome>
      );

    case "portfolio-aws":
      return (
        <FrameChrome title="portfolio / ci-cd" badge="Live · EC2">
          <div className="flex flex-col gap-2.5">
            <div className="flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-2">
              <NodeBox label="git push" sub="main branch" className="flex-1" />
              <FlowArrow />
              <NodeBox label="GH Actions" sub="ssh + compose" accent className="flex-1" />
              <FlowArrow />
              <NodeBox label="AWS EC2" sub=":80 → :3000" className="flex-1" />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              <NodeBox label="3-Stage Build" sub="node:22-alpine" />
              <NodeBox label="Amazon ECR" sub="image registry" />
              <NodeBox label="Minikube" sub="k8s manifests" />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 px-2.5 py-1.5 rounded bg-[#161613] border border-[#25241F] font-mono text-[10px]">
              <span className="text-[#9C978B]">user: nextjs (non-root)</span>
              <span className="text-[#7CE599]">● http://16.4.46.119</span>
            </div>
          </div>
        </FrameChrome>
      );

    case "ai-agents":
      return (
        <FrameChrome title="agents / linux" badge="n8n + OpenClaw">
          <div className="flex flex-col gap-2.5">
            <div className="flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-2">
              <NodeBox label="Webhook" sub="REST ingest" className="flex-1" />
              <FlowArrow />
              <NodeBox label="n8n Engine" sub="route · transform" accent className="flex-1" />
              <FlowArrow />
              <NodeBox label="OpenClaw" sub="model aliases" className="flex-1" />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              <NodeBox label="Model A" sub="primary LLM" />
              <NodeBox label="Model B" sub="fallback route" />
              <NodeBox label="Action Out" sub="API / notify" />
            </div>
            <div className="px-2.5 py-1.5 rounded bg-[#161613] border border-[#25241F] font-mono text-[10px] text-[#9C978B]">
              docker-compose · self-hosted on linux
            </div>
          </div>
        </FrameChrome>
      );

    case "foodvision":
      return (
        <FrameChrome title="foodvision / cv client" badge="React SPA">
          <div className="flex flex-col gap-2.5">
            <div className="flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-2">
              <NodeBox label="Image Input" sub="upload · check" className="flex-1" />
              <FlowArrow />
              <NodeBox label="Vision API" sub="dish inference" accent className="flex-1" />
              <FlowArrow />
              <NodeBox label="Nutrition UI" sub="macro summary" className="flex-1" />
            </div>
            <div className="rounded border border-[#2A2923] bg-[#141411] p-2.5 flex items-center justify-between gap-3">
              <div className="space-y-1.5 flex-1">
                <div className="h-1.5 w-3/4 rounded-full bg-[#D9A043]/60" />
                <div className="h-1.5 w-1/2 rounded-full bg-[#3A372F]" />
                <div className="h-1.5 w-2/3 rounded-full bg-[#2C2A24]" />
              </div>
              <div className="font-mono text-[10px] text-[#9C978B] text-right leading-snug">
                edge-case
                <br />
                fallbacks
              </div>
            </div>
          </div>
        </FrameChrome>
      );
  }
}
