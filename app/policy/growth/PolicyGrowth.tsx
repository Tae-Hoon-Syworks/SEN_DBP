"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowUp, ChevronLeft, ChevronRight, Lightbulb } from "lucide-react";
import { DENSITY_RAMP } from "../../components/growth/frame";
import { GrowthMap, GrowthMapSkeleton } from "../../components/growth/GrowthMap";
import { aggregate, bottleneck, cohort } from "./data";

type View = "default" | "loading" | "error";

const views: { id: View; label: string }[] = [
  { id: "default", label: "기본" },
  { id: "loading", label: "로딩" },
  { id: "error", label: "오류" },
];

function Cohort() {
  return (
    <div className="space-y-3">
      {cohort.map((s) => (
        <div key={s.label}>
          <div className="flex items-baseline justify-between">
            <span className="text-[13px] font-medium text-foreground">{s.label}</span>
            <span className="flex items-center gap-2 text-[13px] text-muted">
              <span className="tabular-nums">{Math.round(s.ratio * 100)}%</span>
              {s.delta && (
                <span className="inline-flex items-center gap-0.5 text-muted">
                  <ArrowUp size={12} strokeWidth={2.5} />
                  {s.delta}
                </span>
              )}
            </span>
          </div>
          <div className="mt-1 h-2.5 overflow-hidden rounded-full bg-surface">
            <div className="h-full rounded-full bg-brand" style={{ width: `${s.ratio * 100}%` }} />
          </div>
        </div>
      ))}
      <p className="pt-1 text-[13px] text-muted">전년 대비 활용·심화 단계로 상향 이동 중이에요.</p>
    </div>
  );
}

export function PolicyGrowth() {
  const router = useRouter();
  const [view, setView] = useState<View>("default");

  return (
    <div className="flex flex-1 flex-col">
      <header className="border-b border-border-subtle bg-canvas">
        <div className="mx-auto flex h-16 w-full max-w-[1080px] flex-wrap items-center gap-3 px-5 md:px-6">
          <Link
            href="/policy/drilldown"
            className="inline-flex items-center gap-1 rounded-sm text-[13px] text-muted transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
          >
            <ChevronLeft size={16} strokeWidth={2} />
            드릴다운
          </Link>
          <span className="text-[15px] font-medium text-foreground">역량 성장 분석</span>
          <select
            aria-label="기간 변경"
            defaultValue="최근 12개월"
            className="ml-auto h-9 rounded-sm border border-hairline bg-canvas px-3 text-[13px] text-foreground outline-none transition-colors focus:border-brand focus:ring-2 focus:ring-brand"
          >
            <option>최근 12개월</option>
            <option>최근 24개월</option>
            <option>2026년</option>
          </select>
        </div>
      </header>

      <main className="mx-auto w-full max-w-[1080px] px-5 pb-16 md:px-6">
        <div className="mt-6 flex items-center gap-3 border-b border-border-subtle pb-3">
          <span className="text-[12px] text-caption">상태 미리보기</span>
          <div className="flex flex-wrap gap-1">
            {views.map((v) => (
              <button
                key={v.id}
                type="button"
                onClick={() => setView(v.id)}
                aria-pressed={view === v.id}
                className={`h-7 rounded-full px-3 text-[13px] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ${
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
            <p className="text-[15px] text-foreground">데이터를 불러오지 못했어요. 잠시 후 다시 시도해 주세요.</p>
            <button
              type="button"
              onClick={() => setView("default")}
              className="mt-3 rounded-sm text-[14px] font-medium text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            >
              다시 시도
            </button>
          </div>
        ) : (
          <>
            <section className="mt-6 rounded-lg border border-border-subtle p-5">
              <h2 className="text-[15px] font-bold text-foreground">단계 이동 (코호트)</h2>
              <div className="mt-4">
                {view === "loading" ? <div className="h-40 rounded-md bg-surface" aria-hidden /> : <Cohort />}
              </div>
            </section>

            <section className="mt-4 rounded-lg border border-border-subtle p-5">
              <div className="flex items-baseline justify-between">
                <h2 className="text-[15px] font-bold text-foreground">청 전체 성장 지도</h2>
                <span className="text-[13px] text-muted">개인 지도의 집계</span>
              </div>
              <p className="mt-1 text-[13px] text-muted">칸 색이 진할수록 그 단계에 도달한 인원 비율이 높아요.</p>
              <div className="mt-4">
                {view === "loading" ? <GrowthMapSkeleton /> : <GrowthMap density={aggregate} legend={false} />}
              </div>
              {view !== "loading" && (
                <div className="mt-4 flex items-center gap-2 text-[12px] text-muted">
                  <span>낮음</span>
                  <div className="flex gap-0.5">
                    {DENSITY_RAMP.map((c) => (
                      <span key={c} className="h-3 w-5 rounded-sm" style={{ backgroundColor: c }} />
                    ))}
                  </div>
                  <span>높음</span>
                </div>
              )}
            </section>

            {view !== "loading" && (
              <section className="mt-4 flex items-start gap-2.5 rounded-lg border border-border-subtle bg-surface-dim p-5">
                <Lightbulb size={20} strokeWidth={2} className="mt-0.5 shrink-0 text-brand" aria-hidden />
                <div>
                  <p className="text-[13px] text-muted">병목 영역</p>
                  <p className="mt-0.5 text-[16px] font-bold text-foreground">{bottleneck}</p>
                </div>
              </section>
            )}

            <div className="mt-8 border-t border-border-subtle pt-6">
              <button
                type="button"
                onClick={() => router.push("/policy/forecast")}
                className="inline-flex h-11 items-center gap-1.5 rounded-sm bg-brand px-5 text-[15px] font-bold text-on-brand transition-colors hover:bg-brand-hover active:bg-brand-active focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
              >
                수요 예측 & 액션 보기
                <ChevronRight size={18} strokeWidth={2.25} />
              </button>
            </div>
          </>
        )}
      </main>
    </div>
  );
}
