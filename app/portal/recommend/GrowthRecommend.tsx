"use client";

import { useState } from "react";
import Link from "next/link";
import { Award, Check, ChevronLeft, ChevronRight, GraduationCap, Sparkles } from "lucide-react";
import { toCells, type CellVariant } from "../../components/growth/frame";
import { GrowthMap, GrowthMapSkeleton } from "../../components/growth/GrowthMap";
import { PERSONAS } from "../personas";
import { diagnosis, recommendations, targets } from "./data";

type View = "default" | "loading" | "error";

const views: { id: View; label: string }[] = [
  { id: "default", label: "기본" },
  { id: "loading", label: "로딩" },
  { id: "error", label: "오류" },
];

const teacher = PERSONAS.find((p) => p.id === "teacher")!;

// 교원 성장 지도에 다음 목표 칸(✦)을 오버레이
function buildCells(): CellVariant[][] {
  const cells = toCells(teacher.earnedLevels);
  for (const [area, level] of targets) cells[area][level] = "target";
  return cells;
}

function StageDots({ stage }: { stage: number }) {
  return (
    <span className="inline-flex items-center gap-1" aria-hidden>
      {[1, 2, 3, 4].map((i) => (
        <span key={i} className={`h-2 w-2 rounded-full ${i <= stage ? "bg-brand" : "bg-hairline"}`} />
      ))}
    </span>
  );
}

export function GrowthRecommend() {
  const [view, setView] = useState<View>("default");
  const [applied, setApplied] = useState<Set<string>>(new Set());
  const cells = buildCells();

  const apply = (id: string) => setApplied((prev) => new Set(prev).add(id));

  return (
    <div className="flex flex-1 flex-col">
      <header className="border-b border-border-subtle bg-canvas">
        <div className="mx-auto flex h-14 w-full max-w-[1080px] items-center gap-3 px-5 md:px-6">
          <Link
            href="/portal"
            className="inline-flex items-center gap-1 rounded-sm text-[13px] text-muted transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
          >
            <ChevronLeft size={16} strokeWidth={2} />
            홈
          </Link>
          <span className="flex items-center gap-1.5 text-[15px] font-medium text-foreground">
            <Sparkles size={16} strokeWidth={2} className="text-brand" aria-hidden />
            AI 성장 추천
          </span>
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
            <p className="text-[15px] text-foreground">추천을 불러오지 못했어요. 잠시 후 다시 시도해 주세요.</p>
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
            <section className="pt-8">
              <p className="flex items-center gap-2 text-[14px] text-muted">
                {teacher.name}의 현재 단계
                <span className="font-medium text-foreground">{diagnosis.stageLabel}</span>
                <StageDots stage={diagnosis.stage} />
              </p>
              <h1 className="mt-2 text-[22px] font-bold leading-[1.4] text-foreground">
                {view === "loading" ? "성장 단계를 진단하고 있어요…" : diagnosis.line}
              </h1>
            </section>

            <div className="mt-6 grid gap-8 lg:grid-cols-2">
              <section>
                <h2 className="text-[17px] font-bold text-foreground">성장 지도</h2>
                <p className="mt-1 text-[13px] text-muted">✦ 표시가 지금 채우면 좋은 다음 목표예요.</p>
                <div className="mt-4">
                  {view === "loading" ? (
                    <GrowthMapSkeleton />
                  ) : (
                    <GrowthMap cells={cells} legend={false} />
                  )}
                </div>
                {view !== "loading" && (
                  <div className="mt-4 flex flex-wrap items-center gap-4 text-[12px] text-muted">
                    <span className="flex items-center gap-1.5">
                      <span className="flex h-4 w-4 items-center justify-center rounded-sm bg-brand text-on-brand">
                        <Check size={11} strokeWidth={3} />
                      </span>
                      획득
                    </span>
                    <span className="flex items-center gap-1.5">
                      <span className="flex h-4 w-4 items-center justify-center rounded-sm border-2 border-dashed border-brand text-brand">
                        <Sparkles size={10} strokeWidth={2} />
                      </span>
                      다음 목표
                    </span>
                    <span className="flex items-center gap-1.5">
                      <span className="h-4 w-4 rounded-sm border border-border-subtle bg-surface" />
                      미획득
                    </span>
                  </div>
                )}
              </section>

              <section>
                <h2 className="text-[17px] font-bold text-foreground">다음 배지 추천</h2>
                <div className="mt-4 space-y-3">
                  {view === "loading"
                    ? Array.from({ length: 2 }).map((_, i) => (
                        <div key={i} className="h-32 rounded-lg border border-border-subtle bg-surface" aria-hidden />
                      ))
                    : recommendations.map((r) => {
                        const done = applied.has(r.id);
                        return (
                          <div key={r.id} className="rounded-lg border border-border-subtle p-4">
                            <div className="flex gap-3">
                              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-brand text-on-brand" aria-hidden>
                                <Award size={22} strokeWidth={1.75} />
                              </span>
                              <div className="min-w-0">
                                <h3 className="text-[15px] font-bold text-foreground">{r.badge}</h3>
                                <p className="mt-0.5 text-[13px] leading-relaxed text-muted">
                                  <span className="text-foreground">왜?</span> {r.reason}
                                </p>
                              </div>
                            </div>
                            <div className="mt-3 flex items-center justify-between gap-3 border-t border-border-subtle pt-3">
                              <span className="flex min-w-0 items-center gap-1.5 text-[13px] text-muted">
                                <GraduationCap size={15} strokeWidth={2} className="shrink-0" aria-hidden />
                                <span className="truncate">{r.course}</span>
                              </span>
                              <button
                                type="button"
                                onClick={() => apply(r.id)}
                                disabled={done}
                                className={`inline-flex h-9 shrink-0 items-center gap-1 rounded-sm px-4 text-[14px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ${
                                  done
                                    ? "bg-surface text-muted"
                                    : "border border-hairline bg-canvas text-foreground hover:bg-surface"
                                }`}
                              >
                                {done ? (
                                  <>
                                    <Check size={15} strokeWidth={2.5} />
                                    신청됨
                                  </>
                                ) : (
                                  "신청"
                                )}
                              </button>
                            </div>
                          </div>
                        );
                      })}
                </div>
                <p className="mt-3 text-[12px] text-caption">
                  추천은 이수 이력을 바탕으로 한 참고 정보예요. 연수 신청은 연수 시스템으로 연결됩니다.
                </p>
              </section>
            </div>

            <div className="mt-8 border-t border-border-subtle pt-6">
              <Link
                href="/portal/portfolio"
                className="inline-flex h-11 items-center gap-1.5 rounded-sm bg-brand px-5 text-[15px] font-bold text-on-brand transition-colors hover:bg-brand-hover active:bg-brand-active focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
              >
                포트폴리오 만들기
                <ChevronRight size={18} strokeWidth={2.25} />
              </Link>
            </div>
          </>
        )}
      </main>
    </div>
  );
}
