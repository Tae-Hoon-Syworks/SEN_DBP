"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Check,
  ChevronLeft,
  Copy,
  ExternalLink,
  QrCode,
  RefreshCw,
} from "lucide-react";
import {
  badges,
  summarize,
  DEFAULT_SELECTED,
  DEFAULT_TITLE,
  SHARE_URL,
} from "./data";

type Status = "form" | "loading" | "done" | "error";

const previewStates: { id: Status; label: string }[] = [
  { id: "form", label: "작성" },
  { id: "loading", label: "로딩" },
  { id: "done", label: "완료" },
  { id: "error", label: "오류" },
];

export function PortfolioBuilder() {
  const [title, setTitle] = useState(DEFAULT_TITLE);
  const [selected, setSelected] = useState<Set<string>>(new Set(DEFAULT_SELECTED));
  const [status, setStatus] = useState<Status>("form");
  const [copied, setCopied] = useState(false);

  const chosen = badges.filter((b) => selected.has(b.id));
  const summary = summarize(chosen);
  const canGenerate = chosen.length > 0;

  function toggle(id: string) {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
    if (status === "done") setStatus("form");
  }
  function generate() {
    if (!canGenerate) return;
    setStatus("loading");
    setTimeout(() => setStatus("done"), 700);
  }
  function copyLink() {
    try {
      navigator.clipboard?.writeText(`https://${SHARE_URL}`);
    } catch {
      /* 데모 — 무시 */
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="flex flex-1 flex-col">
      <header className="border-b border-border-subtle bg-canvas">
        <div className="mx-auto flex h-14 w-full max-w-[1080px] items-center gap-3 px-5 md:px-6">
          <Link
            href="/portal"
            className="inline-flex items-center gap-1 rounded-sm text-[13px] text-muted transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
          >
            <ChevronLeft size={16} strokeWidth={2} />
            뒤로
          </Link>
          <span className="text-[15px] font-medium text-foreground">포트폴리오 만들기</span>
        </div>
      </header>

      <main className="mx-auto w-full max-w-[1080px] px-5 pb-16 md:px-6">
        <div className="mt-6 flex items-center gap-3 border-b border-border-subtle pb-3">
          <span className="text-[12px] text-caption">상태 미리보기</span>
          <div className="flex flex-wrap gap-1">
            {previewStates.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setStatus(s.id)}
                aria-pressed={status === s.id}
                className={`h-7 rounded-full px-3 text-[13px] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ${
                  status === s.id ? "bg-foreground text-canvas" : "bg-surface text-foreground hover:bg-hairline"
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_340px]">
          {/* 편집: 제목 + 배지 고르기 */}
          <div>
            <label htmlFor="pf-title" className="block text-[13px] font-medium text-foreground">
              제목
            </label>
            <input
              id="pf-title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="예: AI·디지털 교수 전문성"
              className="mt-1.5 h-11 w-full rounded-sm border border-hairline bg-canvas px-3 text-[15px] text-foreground outline-none transition-colors placeholder:text-disabled focus:border-brand focus:ring-2 focus:ring-brand"
            />

            <h2 className="mt-6 text-[15px] font-bold text-foreground">담을 배지 고르기</h2>
            <p className="mt-1 text-[13px] text-muted">탭해서 선택하면 자동 요약이 갱신돼요.</p>
            <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {badges.map((b) => {
                const on = selected.has(b.id);
                return (
                  <button
                    key={b.id}
                    type="button"
                    onClick={() => toggle(b.id)}
                    aria-pressed={on}
                    className={`flex items-center gap-3 rounded-md border p-3 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ${
                      on ? "border-brand ring-1 ring-brand" : "border-border-subtle hover:bg-surface"
                    }`}
                  >
                    <span
                      className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-sm border ${
                        on ? "border-brand bg-brand text-on-brand" : "border-hairline bg-canvas"
                      }`}
                      aria-hidden
                    >
                      {on && <Check size={13} strokeWidth={3} />}
                    </span>
                    <span className="min-w-0">
                      <span className="block truncate text-[14px] font-medium text-foreground">{b.name}</span>
                      <span className="block text-[12px] text-muted">
                        {b.area} · {b.level} 단계
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 미리보기 / 생성 결과 */}
          <aside>
            {status === "done" ? (
              <div className="rounded-lg border border-border-subtle p-4">
                <p className="flex items-center gap-2 text-[15px] font-bold text-brand">
                  <Check size={18} strokeWidth={2.5} />
                  공유 링크가 만들어졌어요
                </p>
                <div className="mt-3 flex items-center gap-2 rounded-md bg-surface-dim px-3 py-2.5">
                  <span className="min-w-0 flex-1 truncate font-mono text-[13px] text-foreground">
                    {SHARE_URL}
                  </span>
                  <button
                    type="button"
                    onClick={copyLink}
                    aria-label="링크 복사"
                    className="shrink-0 rounded-sm p-1 text-muted transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                  >
                    <Copy size={16} strokeWidth={2} />
                  </button>
                </div>
                {copied && <p className="mt-1.5 text-[12px] text-brand">링크가 복사됐어요.</p>}
                <div className="mt-4 flex flex-col items-center rounded-md border border-border-subtle p-4">
                  <span className="flex h-24 w-24 items-center justify-center rounded-md text-foreground" aria-label="공유 QR 코드">
                    <QrCode size={80} strokeWidth={1.25} />
                  </span>
                </div>
                <p className="mt-3 text-[13px] leading-relaxed text-muted">
                  받는 사람은 로그인 없이 배지와 검증까지 확인할 수 있어요.
                </p>
                <Link
                  href="/verify"
                  className="mt-4 inline-flex h-11 w-full items-center justify-center gap-1.5 rounded-sm bg-brand px-4 text-[14px] font-bold text-on-brand transition-colors hover:bg-brand-hover active:bg-brand-active focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                >
                  <ExternalLink size={16} strokeWidth={2.25} />
                  공유 페이지 열기
                </Link>
                <button
                  type="button"
                  onClick={() => setStatus("form")}
                  className="mt-2 inline-flex h-10 w-full items-center justify-center gap-1.5 rounded-sm text-[13px] font-medium text-muted transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                >
                  <RefreshCw size={15} strokeWidth={2} />
                  다시 만들기
                </button>
              </div>
            ) : status === "error" ? (
              <div className="rounded-lg border border-border-subtle p-6 text-center">
                <p className="text-[14px] text-foreground">
                  공유 링크를 만들지 못했어요. 잠시 후 다시 시도해 주세요.
                </p>
                <button
                  type="button"
                  onClick={generate}
                  className="mt-3 rounded-sm text-[14px] font-medium text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                >
                  다시 시도
                </button>
              </div>
            ) : (
              <div className="rounded-lg border border-border-subtle p-4">
                <p className="text-[12px] text-caption">미리보기</p>
                <p className="mt-1 text-[16px] font-bold text-foreground">
                  {title.trim() || "제목 없음"}
                </p>
                <p className="mt-2 text-[13px] text-muted">
                  {summary ?? "담을 배지를 선택해 주세요."}
                </p>
                <button
                  type="button"
                  onClick={generate}
                  disabled={!canGenerate || status === "loading"}
                  className="mt-4 inline-flex h-11 w-full items-center justify-center gap-1.5 rounded-sm bg-brand px-4 text-[15px] font-bold text-on-brand transition-colors hover:bg-brand-hover active:bg-brand-active focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand disabled:cursor-not-allowed disabled:bg-hairline disabled:text-disabled"
                >
                  {status === "loading" ? "링크 생성 중…" : "공유 링크 생성"}
                </button>
                <p className="mt-3 text-[12px] leading-relaxed text-caption">
                  생성하면 로그인 없이 배지·검증까지 볼 수 있는 링크와 QR이 만들어져요.
                </p>
              </div>
            )}
          </aside>
        </div>
      </main>
    </div>
  );
}
