"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import {
  Award,
  BadgeCheck,
  ChevronLeft,
  ChevronRight,
  Copy,
  ExternalLink,
  FileText,
  QrCode,
  Share2,
  ShieldAlert,
  ShieldCheck,
} from "lucide-react";
import { PortalNav } from "../PortalNav";
import { LearningPath } from "../LearningPath";
import { badgeDetail as b } from "./data";

type View = "verified" | "expired" | "loading" | "error";

const views: { id: View; label: string }[] = [
  { id: "verified", label: "검증됨" },
  { id: "expired", label: "만료" },
  { id: "loading", label: "로딩" },
  { id: "error", label: "오류" },
];

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex justify-between gap-4 border-t border-border-subtle py-3">
      <dt className="shrink-0 text-[14px] text-muted">{label}</dt>
      <dd className="text-right text-[15px] text-foreground">{children}</dd>
    </div>
  );
}

export function BadgeDetail() {
  const [view, setView] = useState<View>("verified");
  const [copied, setCopied] = useState(false);
  const expired = view === "expired";

  function copyLink() {
    try {
      navigator.clipboard?.writeText(`https://${b.verifyUrl}`);
    } catch {
      /* 데모 — 클립보드 미지원 무시 */
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="flex flex-1 flex-col">
      <PortalNav />

      <main className="mx-auto w-full max-w-[1080px] px-5 pb-16 md:px-6">
        <div className="mt-6 flex items-center justify-between gap-3">
          <Link
            href="/portal"
            className="inline-flex items-center gap-1 rounded-sm text-[14px] text-muted transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
          >
            <ChevronLeft size={16} strokeWidth={2} />
            홈 · 내 배지
          </Link>
          <Link
            href="/portal/portfolio"
            className="inline-flex h-9 items-center gap-1.5 rounded-sm border border-hairline bg-canvas px-4 text-[15px] font-medium text-foreground transition-colors hover:bg-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
          >
            <Share2 size={16} strokeWidth={2} />
            공유
          </Link>
        </div>

        <div className="mt-4 flex items-center gap-3 border-b border-border-subtle pb-3">
          <span className="text-[13px] text-caption">상태 미리보기</span>
          <div className="flex flex-wrap gap-1">
            {views.map((v) => (
              <button
                key={v.id}
                type="button"
                onClick={() => setView(v.id)}
                aria-pressed={view === v.id}
                className={`h-7 rounded-full px-3 text-[14px] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ${
                  view === v.id ? "bg-foreground text-canvas" : "bg-surface text-foreground hover:bg-hairline"
                }`}
              >
                {v.label}
              </button>
            ))}
          </div>
        </div>

        {view === "error" ? (
          <div className="mt-6 rounded-md border border-border-subtle px-5 py-14 text-center">
            <p className="text-[16px] text-foreground">
              배지를 불러오지 못했어요. 잠시 후 다시 시도해 주세요.
            </p>
            <button
              type="button"
              onClick={() => setView("verified")}
              className="mt-3 rounded-sm text-[15px] font-medium text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            >
              다시 시도
            </button>
          </div>
        ) : view === "loading" ? (
          <div className="mt-8 max-w-[640px] space-y-4" aria-hidden>
            <div className="flex items-center gap-4">
              <div className="h-16 w-16 rounded-md bg-surface" />
              <div className="space-y-2">
                <div className="h-5 w-40 rounded-sm bg-surface" />
                <div className="h-3.5 w-28 rounded-sm bg-surface" />
              </div>
            </div>
            <div className="h-16 rounded-md bg-surface" />
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="h-5 rounded-sm bg-surface" />
            ))}
          </div>
        ) : (
          <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_300px]">
            <div>
              {/* 배지 히어로 */}
              <div className="flex items-center gap-4">
                <span
                  className="flex h-16 w-16 shrink-0 items-center justify-center rounded-md bg-brand text-on-brand"
                  aria-hidden
                >
                  <Award size={30} strokeWidth={1.75} />
                </span>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h1 className="text-[23px] font-bold leading-[1.36] text-foreground">
                      {b.name}
                    </h1>
                    {expired ? (
                      <span className="rounded-sm bg-error px-1.5 py-0.5 text-[13px] font-bold text-on-brand">
                        만료
                      </span>
                    ) : (
                      <span className="rounded-sm border border-brand px-1.5 py-0.5 text-[13px] font-medium text-brand">
                        유효
                      </span>
                    )}
                  </div>
                  <p className="mt-0.5 text-[15px] text-muted">
                    {b.level} 단계 · {b.area} 영역
                  </p>
                </div>
              </div>

              {/* 검증 배너 */}
              <div
                className={`mt-5 flex items-start gap-2.5 rounded-md border p-4 ${
                  expired ? "border-error/40 bg-error/5" : "border-border-subtle bg-surface-dim"
                }`}
              >
                {expired ? (
                  <ShieldAlert size={20} strokeWidth={2} className="mt-0.5 shrink-0 text-error" aria-hidden />
                ) : (
                  <ShieldCheck size={20} strokeWidth={2} className="mt-0.5 shrink-0 text-brand" aria-hidden />
                )}
                <div>
                  <p className={`text-[16px] font-bold ${expired ? "text-error" : "text-brand"}`}>
                    {expired ? "유효기간이 지난 배지입니다" : "표준 검증됨"}
                    <span className="ml-2 text-[13px] font-normal text-muted">{b.standard}</span>
                  </p>
                  <p className="mt-1 text-[14px] leading-relaxed text-muted">
                    이 배지의 진위는 공개 검증 링크로 확인할 수 있습니다.
                  </p>
                </div>
              </div>

              {/* 표준 필드 record */}
              <dl className="mt-6">
                <Row label="발행기관">
                  <span className="inline-flex items-center gap-1 font-medium">
                    {b.issuer}
                    <BadgeCheck size={15} strokeWidth={2} className="text-brand" aria-label="검증된 발행자" />
                  </span>
                </Row>
                <Row label="수령자">{b.recipient}</Row>
                <Row label="발행일">{b.issuedOn}</Row>
                <Row label="유효기간">
                  {expired ? (
                    <span className="text-error">{b.expiredOn} · 만료</span>
                  ) : (
                    b.validity
                  )}
                </Row>
                <Row label="취득조건">{b.criteria}</Row>
              </dl>

              {/* 얻게 되는 역량 (Coursera 'Skills you'll gain') */}
              <section className="mt-6">
                <h2 className="text-[15px] font-bold text-foreground">얻게 되는 역량</h2>
                <ul className="mt-2.5 flex flex-wrap gap-1.5">
                  {b.skills.map((s) => (
                    <li
                      key={s}
                      className="rounded-full bg-surface px-2.5 py-1 text-[13px] text-foreground"
                    >
                      {s}
                    </li>
                  ))}
                </ul>
              </section>

              {/* 이 배지로 이어지는 다음 단계 (Coursera 학습 경로 캐러셀) */}
              <section className="mt-6">
                <h2 className="text-[15px] font-bold text-foreground">이 배지로 이어지는 다음 단계</h2>
                <div className="mt-3">
                  <LearningPath steps={b.nextPath} />
                </div>
              </section>

              <div className="mt-8 border-t border-border-subtle pt-6">
                <Link
                  href="/portal/recommend"
                  className="inline-flex h-11 items-center gap-1.5 rounded-sm bg-brand px-5 text-[16px] font-bold text-on-brand transition-colors hover:bg-brand-hover active:bg-brand-active focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                >
                  다음 한 걸음: 성장 추천 보기
                  <ChevronRight size={18} strokeWidth={2.25} />
                </Link>
              </div>
            </div>

            {/* 증거자료 + QR/검증 */}
            <aside className="space-y-6">
              <section>
                <h2 className="text-[15px] font-bold text-foreground">증거자료</h2>
                <ul className="mt-3 space-y-2">
                  {b.evidence.map((f) => (
                    <li
                      key={f.id}
                      className="flex items-center gap-2 rounded-md border border-border-subtle px-3 py-2.5"
                    >
                      <FileText size={16} strokeWidth={2} className="shrink-0 text-muted" aria-hidden />
                      <span className="truncate text-[14px] text-foreground">{f.name}</span>
                    </li>
                  ))}
                </ul>
              </section>

              <section>
                <h2 className="text-[15px] font-bold text-foreground">공개 검증</h2>
                <div className="mt-3 flex flex-col items-center rounded-md border border-border-subtle p-4">
                  <span className="flex h-28 w-28 items-center justify-center rounded-md bg-canvas text-foreground" aria-label="검증 QR 코드">
                    <QrCode size={88} strokeWidth={1.25} />
                  </span>
                  <p className="mt-2 break-all text-center text-[13px] text-caption">{b.verifyUrl}</p>
                </div>
                <div className="mt-3 space-y-2">
                  <button
                    type="button"
                    onClick={copyLink}
                    className="inline-flex h-10 w-full items-center justify-center gap-1.5 rounded-sm border border-hairline bg-canvas px-4 text-[15px] font-medium text-foreground transition-colors hover:bg-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                  >
                    <Copy size={16} strokeWidth={2} />
                    {copied ? "링크가 복사됐어요" : "공개 검증 링크 복사"}
                  </button>
                  <Link
                    href="/verify"
                    className="inline-flex h-10 w-full items-center justify-center gap-1.5 rounded-sm bg-brand px-4 text-[15px] font-bold text-on-brand transition-colors hover:bg-brand-hover active:bg-brand-active focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                  >
                    <ExternalLink size={16} strokeWidth={2.25} />
                    공개 검증 페이지 열기
                  </Link>
                </div>
              </section>
            </aside>
          </div>
        )}
      </main>
    </div>
  );
}
