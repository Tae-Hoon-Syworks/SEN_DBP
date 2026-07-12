"use client";

import { useState } from "react";
import Link from "next/link";
import {
  BadgeCheck,
  CheckCircle2,
  Clock,
  ExternalLink,
  RefreshCw,
  Wallet,
  XCircle,
} from "lucide-react";
import { PUBLISH } from "./credential";
import { CredentialPreview } from "./CredentialPreview";

type Phase = "form" | "pending" | "rejected" | "issued";

const previewPhases: { id: Phase; label: string }[] = [
  { id: "form", label: "발급 전" },
  { id: "pending", label: "승인 대기" },
  { id: "rejected", label: "반려" },
  { id: "issued", label: "발행 완료" },
];

const primaryBtn =
  "inline-flex h-11 items-center justify-center gap-1.5 rounded-sm bg-brand px-5 text-[15px] font-bold text-on-brand transition-colors hover:bg-brand-hover active:bg-brand-active focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand";
const secondaryBtn =
  "inline-flex h-11 items-center justify-center gap-1.5 rounded-sm border border-hairline bg-canvas px-5 text-[14px] font-medium text-foreground transition-colors hover:bg-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand";

export function BadgePublish() {
  const [phase, setPhase] = useState<Phase>("form");
  const [method, setMethod] = useState<"batch" | "individual">("batch");

  return (
    <div className="pt-8">
      <div className="mb-6 flex items-center gap-3 border-b border-border-subtle pb-3">
        <span className="text-[12px] text-caption">상태 미리보기</span>
        <div className="flex flex-wrap gap-1">
          {previewPhases.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setPhase(p.id)}
              aria-pressed={phase === p.id}
              className={`h-7 rounded-full px-3 text-[13px] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ${
                phase === p.id
                  ? "bg-foreground text-canvas"
                  : "bg-surface text-foreground hover:bg-hairline"
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      {/* 발급 요약 + 중복 발급 감지 */}
      <div className="rounded-md border border-border-subtle p-4">
        <p className="text-[15px] text-foreground">
          대상 <span className="font-bold">{PUBLISH.target}명</span> · 배지
          「{PUBLISH.badgeName}」
        </p>
        <p className="mt-1 text-[13px] text-muted">
          이수 완료자 {PUBLISH.matched}명 중 이미 발급된 {PUBLISH.duplicates}명을 제외했어요.
        </p>
      </div>

      {phase === "form" && (
        <section className="mt-6">
          <h2 className="text-[15px] font-bold text-foreground">발급 방식</h2>
          <div className="mt-3 space-y-2">
            {[
              { id: "batch", label: "일괄 발급", desc: "대상자 전체에게 한 번에 발급해요." },
              { id: "individual", label: "개별 발급", desc: "대상자를 확인하며 하나씩 발급해요." },
            ].map((m) => (
              <label
                key={m.id}
                className={`flex cursor-pointer items-start gap-3 rounded-md border p-4 transition-colors ${
                  method === m.id ? "border-brand ring-1 ring-brand" : "border-border-subtle hover:bg-surface"
                }`}
              >
                <input
                  type="radio"
                  name="issue-method"
                  value={m.id}
                  checked={method === m.id}
                  onChange={() => setMethod(m.id as "batch" | "individual")}
                  className="mt-0.5 h-4 w-4 accent-brand"
                />
                <span>
                  <span className="block text-[14px] font-medium text-foreground">{m.label}</span>
                  <span className="block text-[13px] text-muted">{m.desc}</span>
                </span>
              </label>
            ))}
          </div>
          <div className="mt-6 flex items-center justify-between border-t border-border-subtle pt-6">
            <Link href="/console/new/recipients" className={secondaryBtn}>
              이전
            </Link>
            <button type="button" onClick={() => setPhase("pending")} className={primaryBtn}>
              {method === "batch" ? "일괄 발급 실행" : "개별 발급 시작"}
            </button>
          </div>
        </section>
      )}

      {phase === "pending" && (
        <section className="mt-6">
          <div className="rounded-md border border-border-subtle p-5">
            <div className="flex items-center gap-2">
              <Clock size={18} strokeWidth={2} className="text-warning" aria-hidden />
              <p className="text-[15px] font-medium text-foreground">
                {PUBLISH.target}건이 발급되어 승인을 기다리고 있어요
              </p>
            </div>
            <p className="mt-2 text-[13px] text-muted">
              승인권자: {PUBLISH.approver} · 승인 전에는 표준 크리덴셜로 발행되지 않습니다.
            </p>
            <div className="mt-4 flex gap-2">
              <button type="button" onClick={() => setPhase("issued")} className={primaryBtn}>
                승인
              </button>
              <button type="button" onClick={() => setPhase("rejected")} className={secondaryBtn}>
                반려
              </button>
            </div>
          </div>
        </section>
      )}

      {phase === "rejected" && (
        <section className="mt-6">
          <div className="rounded-md border border-border-subtle p-5">
            <div className="flex items-center gap-2">
              <XCircle size={18} strokeWidth={2} className="text-error" aria-hidden />
              <p className="text-[15px] font-medium text-foreground">발급이 반려되었어요</p>
            </div>
            <p className="mt-2 text-[13px] text-muted">
              반려된 배지는 표준 크리덴셜로 발행되지 않습니다. 내용을 확인한 뒤 다시 발급할 수 있어요.
            </p>
            <button
              type="button"
              onClick={() => setPhase("form")}
              className={`${secondaryBtn} mt-4`}
            >
              <RefreshCw size={16} strokeWidth={2} />
              다시 발급
            </button>
          </div>
        </section>
      )}

      {phase === "issued" && (
        <section className="mt-6">
          <div className="flex items-center gap-2">
            <CheckCircle2 size={22} strokeWidth={2} className="text-brand" aria-hidden />
            <h2 className="text-[17px] font-bold text-foreground">표준 발행 완료</h2>
          </div>
          <p className="mt-1.5 text-[14px] text-muted">
            {PUBLISH.target}건이 Open Badges 3.0 / W3C VC로 발행되었습니다.
          </p>

          <div className="mt-4">
            <CredentialPreview />
          </div>

          <div className="mt-4 rounded-md border border-border-subtle bg-surface-dim p-4">
            <div className="flex items-start gap-2">
              <Wallet size={18} strokeWidth={2} className="mt-0.5 shrink-0 text-brand" aria-hidden />
              <p className="text-[13px] leading-relaxed text-foreground">
                대상자의 교원 포털 지갑에 자동 반영되고, 배지마다 공개 검증 링크가 생성되었어요.
              </p>
            </div>
          </div>

          <div className="mt-6 flex flex-col gap-2 border-t border-border-subtle pt-6 sm:flex-row sm:justify-end">
            <Link href="/console" className={secondaryBtn}>
              발급 콘솔로 돌아가기
            </Link>
            <Link href="/verify" className={primaryBtn}>
              <ExternalLink size={18} strokeWidth={2.25} />
              공개 검증 페이지 열기
            </Link>
          </div>

          <p className="mt-4 flex items-center gap-1.5 text-[12px] text-caption">
            <BadgeCheck size={14} strokeWidth={2} className="text-brand" aria-hidden />
            서울특별시교육청이 발행한 진본 크리덴셜입니다.
          </p>
        </section>
      )}
    </div>
  );
}
