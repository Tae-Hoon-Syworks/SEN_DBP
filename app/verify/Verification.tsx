"use client";

import { useState, type ComponentType } from "react";
import {
  AlertTriangle,
  Link2Off,
  Loader2,
  ShieldCheck,
  ShieldX,
} from "lucide-react";
import { verifyBadge } from "./data";
import { VerifiedRecord } from "./VerifiedRecord";

type VState = "verified" | "loading" | "expired" | "failed" | "revoked";

const previewStates: { id: VState; label: string }[] = [
  { id: "verified", label: "검증됨" },
  { id: "loading", label: "검증 중" },
  { id: "expired", label: "만료" },
  { id: "failed", label: "검증 실패" },
  { id: "revoked", label: "링크 만료" },
];

type Tone = "brand" | "warning" | "error" | "muted";

const status: Record<
  Exclude<VState, "loading">,
  { icon: ComponentType<{ size?: number; strokeWidth?: number; className?: string }>; tone: Tone; title: string; sub: string }
> = {
  verified: {
    icon: ShieldCheck,
    tone: "brand",
    title: "검증됨 — 위·변조 없음",
    sub: "서울특별시교육청이 발행한 진본 크리덴셜입니다.",
  },
  expired: {
    icon: AlertTriangle,
    tone: "warning",
    title: "유효기간이 지난 배지입니다",
    sub: "진본 크리덴셜이지만, 현재는 유효하지 않습니다.",
  },
  failed: {
    icon: ShieldX,
    tone: "error",
    title: "검증 실패 — 위·변조가 감지되었습니다",
    sub: "이 배지는 서울특별시교육청의 발행 기록과 일치하지 않습니다.",
  },
  revoked: {
    icon: Link2Off,
    tone: "muted",
    title: "만료되었거나 폐기된 링크예요",
    sub: "이 공유 링크는 더 이상 유효하지 않습니다. 배지 소유자에게 새 링크를 요청해 주세요.",
  },
};

const toneText: Record<Tone, string> = {
  brand: "text-brand",
  warning: "text-warning",
  error: "text-error",
  muted: "text-muted",
};

export function Verification() {
  const [state, setState] = useState<VState>("verified");
  const showRecord = state === "verified" || state === "expired";
  const s = state === "loading" ? null : status[state];
  const Icon = s?.icon;

  return (
    <main className="mx-auto w-full max-w-[600px] px-5 py-8">
      <div className="mb-6 flex flex-wrap items-center gap-3 rounded-md border border-border-subtle bg-canvas px-4 py-3">
        <span className="text-[12px] text-caption">상태 미리보기</span>
        <div className="flex flex-wrap gap-1">
          {previewStates.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setState(p.id)}
              aria-pressed={state === p.id}
              className={`h-7 rounded-full px-3 text-[13px] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ${
                state === p.id
                  ? "bg-foreground text-canvas"
                  : "bg-surface text-foreground hover:bg-hairline"
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      <div className="rounded-lg border border-border-subtle bg-canvas p-6 shadow-[var(--shadow-subtle)]">
        {state === "loading" ? (
          <div className="flex flex-col items-center py-10 text-center">
            <Loader2 size={28} strokeWidth={2} className="animate-spin text-muted" aria-hidden />
            <p className="mt-3 text-[14px] text-muted">배지를 검증하고 있어요…</p>
          </div>
        ) : (
          <>
            <div className="flex flex-col items-center text-center">
              {Icon && (
                <Icon size={40} strokeWidth={2} className={toneText[s!.tone]} />
              )}
              <h2 className={`mt-3 text-[19px] font-bold leading-[1.4] ${toneText[s!.tone]}`}>
                {s!.title}
              </h2>
              <p className="mt-1.5 text-[14px] leading-relaxed text-foreground">{s!.sub}</p>
              {showRecord && (
                <p className="mt-2 text-[12px] text-caption">표준 · {verifyBadge.standard}</p>
              )}
            </div>

            {showRecord && (
              <div className="mt-6 border-t border-border-subtle pt-6">
                <VerifiedRecord expired={state === "expired"} />
              </div>
            )}
          </>
        )}
      </div>

      <p className="mt-4 text-center text-[12px] leading-relaxed text-caption">
        검증 시각 {verifyBadge.verifiedAt} · 서울특별시교육청 검증
        <br />
        sen-badge.kr/verify/{verifyBadge.verifyId}
      </p>
    </main>
  );
}
