"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronLeft, Download, RotateCcw } from "lucide-react";
import { actions, forecasts } from "./data";

type View = "default" | "loading" | "error";

const views: { id: View; label: string }[] = [
  { id: "default", label: "기본" },
  { id: "loading", label: "로딩" },
  { id: "error", label: "오류" },
];

function ForecastBars() {
  const max = Math.max(...forecasts.map((f) => Math.max(f.demand, f.capacity)));
  return (
    <ul className="space-y-5">
      {forecasts.map((f) => {
        const over = f.demand > f.capacity;
        return (
          <li key={f.area}>
            <div className="flex items-center justify-between gap-2">
              <span className="text-[15px] font-medium text-foreground">{f.area}</span>
              {over && (
                <span className="rounded-sm border border-warning px-1.5 py-0.5 text-[13px] font-medium text-warning">
                  증설 후보
                </span>
              )}
            </div>
            <div className="mt-2 space-y-1.5">
              <div className="flex items-center gap-2">
                <span className="w-8 shrink-0 text-[13px] text-muted">수요</span>
                <div className="h-3 flex-1 overflow-hidden rounded-full bg-surface">
                  <div className="h-full rounded-full bg-brand" style={{ width: `${(f.demand / max) * 100}%` }} />
                </div>
                <span className="w-14 shrink-0 text-right text-[14px] tabular-nums text-foreground">
                  {f.demand.toLocaleString("ko-KR")}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-8 shrink-0 text-[13px] text-muted">정원</span>
                <div className="h-3 flex-1 overflow-hidden rounded-full bg-surface">
                  <div
                    className="h-full rounded-full border border-hairline bg-canvas"
                    style={{ width: `${(f.capacity / max) * 100}%` }}
                  />
                </div>
                <span className="w-14 shrink-0 text-right text-[14px] tabular-nums text-muted">
                  {f.capacity.toLocaleString("ko-KR")}
                </span>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

export function ForecastView() {
  const [view, setView] = useState<View>("default");
  const [applied, setApplied] = useState(false);
  const [exported, setExported] = useState(false);

  return (
    <div className="flex flex-1 flex-col">
      <header className="border-b border-border-subtle bg-canvas">
        <div className="mx-auto flex h-16 w-full max-w-[1080px] flex-wrap items-center gap-3 px-5 md:px-6">
          <Link
            href="/policy/growth"
            className="inline-flex items-center gap-1 rounded-sm text-[14px] text-muted transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
          >
            <ChevronLeft size={16} strokeWidth={2} />
            성장 분석
          </Link>
          <span className="text-[16px] font-medium text-foreground">연수 수요 예측 &amp; 액션</span>
          <select
            aria-label="기간 변경"
            defaultValue="다음 학기"
            className="ml-auto h-9 rounded-sm border border-hairline bg-canvas px-3 text-[14px] text-foreground outline-none transition-colors focus:border-brand focus:ring-2 focus:ring-brand"
          >
            <option>다음 학기</option>
            <option>이번 학기</option>
            <option>다음 연도</option>
          </select>
        </div>
      </header>

      <main className="mx-auto w-full max-w-[1080px] px-5 pb-16 md:px-6">
        <div className="mt-6 flex items-center gap-3 border-b border-border-subtle pb-3">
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
            <p className="text-[16px] text-foreground">예측을 불러오지 못했어요. 잠시 후 다시 시도해 주세요.</p>
            <button
              type="button"
              onClick={() => setView("default")}
              className="mt-3 rounded-sm text-[15px] font-medium text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            >
              다시 시도
            </button>
          </div>
        ) : (
          <>
            <div className="mt-6 grid gap-4 lg:grid-cols-2">
              <section className="rounded-lg border border-border-subtle p-5">
                <h2 className="text-[16px] font-bold text-foreground">영역별 연수 수요</h2>
                <p className="mt-1 text-[14px] text-muted">수요가 정원을 넘는 영역이 증설 후보예요.</p>
                <div className="mt-4">
                  {view === "loading" ? <div className="h-52 rounded-md bg-surface" aria-hidden /> : <ForecastBars />}
                </div>
                <p className="mt-4 text-[13px] text-caption">표본이 적은 영역은 예측에서 제외했어요.</p>
              </section>

              <section className="rounded-lg border border-border-subtle p-5">
                <h2 className="text-[16px] font-bold text-foreground">권고 액션</h2>
                <ol className="mt-4 space-y-3">
                  {actions.map((a, i) => (
                    <li key={a.id} className="rounded-md border border-border-subtle p-4">
                      <p className="text-[15px] font-bold text-foreground">
                        {i + 1}. {a.title}
                      </p>
                      <p className="mt-1 text-[14px] text-muted">근거 · {a.basis}</p>
                      <p className="mt-0.5 text-[14px] text-brand">기대효과 · {a.effect}</p>
                    </li>
                  ))}
                </ol>
                <div className="mt-4 flex flex-col gap-2 sm:flex-row">
                  <button
                    type="button"
                    onClick={() => setApplied(true)}
                    disabled={applied}
                    className="inline-flex h-11 flex-1 items-center justify-center rounded-sm bg-brand px-4 text-[15px] font-bold text-on-brand transition-colors hover:bg-brand-hover active:bg-brand-active focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand disabled:bg-surface disabled:text-muted"
                  >
                    {applied ? "연수 계획에 반영됨" : "연수 계획에 반영"}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setExported(true);
                      setTimeout(() => setExported(false), 2500);
                    }}
                    className="inline-flex h-11 items-center justify-center gap-1.5 rounded-sm border border-hairline bg-canvas px-4 text-[15px] font-medium text-foreground transition-colors hover:bg-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                  >
                    <Download size={16} strokeWidth={2} />
                    {exported ? "내보내는 중…" : "보고서"}
                  </button>
                </div>
              </section>
            </div>

            {/* ↺ 환류 — 정책 판단이 교원 AI 추천의 공급이 됨. 데모 순환 완결점. */}
            <Link
              href="/portal/recommend"
              className="mt-6 flex items-center gap-3 rounded-lg border border-brand bg-surface-dim p-5 transition-colors hover:bg-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            >
              <RotateCcw size={22} strokeWidth={2} className="shrink-0 text-brand" aria-hidden />
              <div className="min-w-0 flex-1">
                <p className="text-[13px] font-medium text-brand">환류</p>
                <p className="mt-0.5 text-[16px] font-bold text-foreground">
                  이 판단은 교원 포털 AI 추천의 공급이 됩니다
                </p>
                <p className="mt-0.5 text-[14px] text-muted">
                  증설·개설 결정이 교원의 다음 성장 추천으로 이어져요.
                </p>
              </div>
            </Link>
          </>
        )}
      </main>
    </div>
  );
}
