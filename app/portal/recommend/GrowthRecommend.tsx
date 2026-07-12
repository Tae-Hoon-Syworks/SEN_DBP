"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, ChevronRight, Pencil, Sparkles } from "lucide-react";
import { toCells, type CellVariant } from "../../components/growth/frame";
import { GrowthMap, GrowthMapSkeleton } from "../../components/growth/GrowthMap";
import { PERSONAS } from "../personas";
import { PortalNav } from "../PortalNav";
import { RecommendationCard } from "../RecommendationCard";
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
  const cells = buildCells();

  return (
    <div className="flex flex-1 flex-col">
      <PortalNav />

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
            <p className="text-[16px] text-foreground">추천을 불러오지 못했어요. 잠시 후 다시 시도해 주세요.</p>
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
            {/* 목표 지향 히어로 (Coursera 'Master X to succeed as Y · Edit goal' 레이아웃 차용) */}
            <section className="pt-8">
              <p className="flex items-center gap-2 text-[15px] text-muted">
                <Sparkles size={16} strokeWidth={2} className="text-brand" aria-hidden />
                {teacher.name}의 현재 단계
                <span className="font-medium text-foreground">{diagnosis.stageLabel}</span>
                <StageDots stage={diagnosis.stage} />
              </p>
              <h1 className="mt-3 text-[23px] font-bold leading-[1.4] text-foreground md:text-[27px]">
                {view === "loading" ? (
                  "성장 단계를 진단하고 있어요…"
                ) : (
                  <>
                    <span className="text-brand">{diagnosis.goalArea}</span> 역량을 키워{" "}
                    <span className="underline decoration-hairline decoration-2 underline-offset-4">
                      ‘{diagnosis.goalStage}’ 단계
                    </span>
                    에 도달하기
                    <Link
                      href="/portal"
                      className="ml-2 inline-flex items-center gap-1 align-middle text-[15px] font-medium text-link hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                    >
                      <Pencil size={14} strokeWidth={2} aria-hidden />
                      목표 수정
                    </Link>
                  </>
                )}
              </h1>
              {view !== "loading" && (
                <p className="mt-2 text-[15px] text-muted">{diagnosis.line}</p>
              )}
            </section>

            {/* 성장 지도 */}
            <section className="mt-8">
              <h2 className="text-[18px] font-bold text-foreground">성장 지도</h2>
              <p className="mt-1 text-[14px] text-muted">✦ 표시가 지금 채우면 좋은 다음 목표예요.</p>
              <div className="mt-4">
                {view === "loading" ? (
                  <GrowthMapSkeleton />
                ) : (
                  <GrowthMap cells={cells} legend={false} />
                )}
              </div>
              {view !== "loading" && (
                <div className="mt-4 flex flex-wrap items-center gap-4 text-[13px] text-muted">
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

            {/* 다음 배지 추천 — Coursera 추천 카드 + 학습 경로 캐러셀 */}
            <section className="mt-10">
              <h2 className="text-[18px] font-bold text-foreground">다음 배지 추천</h2>
              <p className="mt-1 text-[14px] text-muted">
                이수 이력을 바탕으로 이어가면 좋은 연수 경로예요.
              </p>
              <div className="mt-4 space-y-4">
                {view === "loading"
                  ? Array.from({ length: 2 }).map((_, i) => (
                      <div key={i} className="h-52 rounded-lg border border-border-subtle bg-surface" aria-hidden />
                    ))
                  : recommendations.map((r) => <RecommendationCard key={r.id} rec={r} />)}
              </div>
              <p className="mt-3 text-[13px] text-caption">
                추천은 이수 이력을 바탕으로 한 참고 정보예요. 연수 신청은 연수 시스템으로 연결됩니다.
              </p>
            </section>

            <div className="mt-8 border-t border-border-subtle pt-6">
              <Link
                href="/portal/portfolio"
                className="inline-flex h-11 items-center gap-1.5 rounded-sm bg-brand px-5 text-[16px] font-bold text-on-brand transition-colors hover:bg-brand-hover active:bg-brand-active focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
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
