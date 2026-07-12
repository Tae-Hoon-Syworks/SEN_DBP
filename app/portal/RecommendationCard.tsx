"use client";

import { useState } from "react";
import Link from "next/link";
import { Award, Check, Clock, GraduationCap, Layers, Users } from "lucide-react";
import { LearningPath } from "./LearningPath";
import type { Recommendation } from "./recommend/data";

/**
 * 다음 성장 추천 카드 — Coursera의 추천 카드 레이아웃(좌: 발급처 마크·제목·역량 태그·메타·CTA,
 * 우: 학습 경로 캐러셀)을 차용하되, 평점 대신 사실형 메타를 쓰고 색·문구는 SEN 톤을 유지한다.
 */
export function RecommendationCard({ rec }: { rec: Recommendation }) {
  const [applied, setApplied] = useState(false);

  return (
    <article className="rounded-lg border border-border-subtle p-5 transition-shadow duration-150 ease-in-out hover:shadow-[var(--shadow-subtle)]">
      {rec.top && (
        <span className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-surface px-3 py-1 text-[13px] font-medium text-brand">
          <span className="h-1.5 w-1.5 rounded-full bg-brand" aria-hidden />
          가장 알맞은 추천
        </span>
      )}

      <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
        {/* 좌: 배지·역량·메타·CTA */}
        <div className="min-w-0">
          <div className="flex items-start gap-3">
            <span
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-brand text-on-brand"
              aria-hidden
            >
              <Award size={22} strokeWidth={1.75} />
            </span>
            <div className="min-w-0">
              <h3 className="text-[18px] font-bold leading-[1.4] text-foreground">{rec.badge}</h3>
              <p className="mt-0.5 flex items-center gap-1.5 text-[14px] text-muted">
                <GraduationCap size={15} strokeWidth={2} className="shrink-0" aria-hidden />
                <span className="truncate">{rec.course}</span>
              </p>
            </div>
          </div>

          {/* 얻게 되는 역량 (Skills you'll gain) */}
          <div className="mt-4">
            <p className="text-[13px] font-medium text-muted">얻게 되는 역량</p>
            <ul className="mt-2 flex flex-wrap gap-1.5">
              {rec.skills.map((s) => (
                <li
                  key={s}
                  className="rounded-full bg-surface px-2.5 py-1 text-[13px] text-foreground"
                >
                  {s}
                </li>
              ))}
            </ul>
          </div>

          {/* 사실형 메타 (평점 대신) */}
          <dl className="mt-4 flex flex-wrap gap-x-5 gap-y-1.5 text-[14px] text-muted">
            <div className="flex items-center gap-1.5">
              <Layers size={15} strokeWidth={2} className="shrink-0" aria-hidden />
              <dt className="sr-only">수준</dt>
              <dd>{rec.level}</dd>
            </div>
            <div className="flex items-center gap-1.5">
              <Clock size={15} strokeWidth={2} className="shrink-0" aria-hidden />
              <dt className="sr-only">예상 이수</dt>
              <dd>{rec.duration}</dd>
            </div>
            <div className="flex items-center gap-1.5">
              <Users size={15} strokeWidth={2} className="shrink-0" aria-hidden />
              <dt className="sr-only">이수자</dt>
              <dd>{rec.learners}</dd>
            </div>
          </dl>

          <p className="mt-4 text-[14px] leading-relaxed text-muted">
            <span className="font-medium text-foreground">왜 추천하나요?</span> {rec.reason}
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setApplied(true)}
              disabled={applied}
              className={`inline-flex h-11 items-center justify-center gap-1.5 rounded-sm px-5 text-[16px] font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ${
                applied
                  ? "bg-surface text-muted"
                  : "bg-brand text-on-brand hover:bg-brand-hover active:bg-brand-active"
              }`}
            >
              {applied ? (
                <>
                  <Check size={16} strokeWidth={2.5} />
                  신청됨
                </>
              ) : (
                "연수 살펴보기"
              )}
            </button>
            <Link
              href="/portal/badge"
              className="inline-flex h-11 items-center rounded-sm px-2 text-[15px] font-medium text-brand transition-colors hover:text-brand-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            >
              자세히 보기
            </Link>
          </div>
        </div>

        {/* 우: 학습 경로 캐러셀 */}
        <div className="min-w-0 border-t border-border-subtle pt-5 lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0">
          <p className="mb-3 text-[13px] font-medium text-muted">연수 경로</p>
          <LearningPath steps={rec.path} />
        </div>
      </div>
    </article>
  );
}
