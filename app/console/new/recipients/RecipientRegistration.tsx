"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowRight, Download, RefreshCw, UserPlus } from "lucide-react";
import { COURSES } from "./data";
import { RosterList, RosterSkeleton } from "./RosterList";

type Status = "idle" | "loading" | "loaded" | "error";

const previewStates: { id: Status; label: string }[] = [
  { id: "idle", label: "조회 전" },
  { id: "loading", label: "로딩" },
  { id: "loaded", label: "기본" },
  { id: "error", label: "오류" },
];

const secondaryBtn =
  "inline-flex h-10 items-center gap-1.5 rounded-sm border border-hairline bg-canvas px-4 text-[14px] font-medium text-foreground transition-colors hover:bg-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand disabled:cursor-not-allowed disabled:bg-surface disabled:text-disabled";

export function RecipientRegistration() {
  const router = useRouter();
  const [status, setStatus] = useState<Status>("idle");
  const [course, setCourse] = useState(COURSES[0].value);
  const [reviewOpen, setReviewOpen] = useState(false);

  function load() {
    setStatus("loading");
    setReviewOpen(false);
    setTimeout(() => setStatus("loaded"), 700);
  }

  return (
    <div className="pt-8">
      <div className="mb-6 flex items-center gap-3 border-b border-border-subtle pb-3">
        <span className="text-[12px] text-caption">상태 미리보기</span>
        <div className="flex flex-wrap gap-1">
          {previewStates.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setStatus(s.id)}
              aria-pressed={status === s.id}
              className={`h-7 rounded-full px-3 text-[13px] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ${
                status === s.id
                  ? "bg-foreground text-canvas"
                  : "bg-surface text-foreground hover:bg-hairline"
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>

      <section>
        <h2 className="text-[17px] font-bold text-foreground">누구에게 발급하나요?</h2>

        <div className="mt-4 rounded-lg border border-border-subtle p-4">
          <div className="flex items-center gap-2">
            <h3 className="text-[14px] font-medium text-foreground">
              연수 시스템에서 불러오기
            </h3>
            <span className="rounded-full bg-surface px-2 py-0.5 text-[12px] text-muted">
              추천
            </span>
          </div>
          <p className="mt-1.5 text-[13px] text-muted">
            선택한 연수과정의 이수 완료자를 자동으로 조회해요.
          </p>
          <div className="mt-3 flex flex-col gap-2 sm:flex-row sm:items-center">
            <select
              aria-label="연수과정 선택"
              value={course}
              onChange={(e) => setCourse(e.target.value)}
              className="h-10 w-full rounded-sm border border-hairline bg-canvas px-3 text-[14px] text-foreground outline-none transition-colors focus:border-brand focus:ring-2 focus:ring-brand sm:max-w-[22rem]"
            >
              {COURSES.map((c) => (
                <option key={c.value} value={c.value}>
                  {c.label}
                </option>
              ))}
            </select>
            <button
              type="button"
              onClick={load}
              className="inline-flex h-10 shrink-0 items-center justify-center gap-1.5 rounded-sm bg-brand px-5 text-[14px] font-bold text-on-brand transition-colors hover:bg-brand-hover active:bg-brand-active focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            >
              {status === "loaded" || status === "error" ? (
                <>
                  <RefreshCw size={16} strokeWidth={2.25} />
                  다시 불러오기
                </>
              ) : (
                "불러오기"
              )}
            </button>
          </div>
        </div>

        <div className="mt-3 flex flex-col gap-2 sm:flex-row">
          <button type="button" disabled title="데모에서는 자동 조회를 사용해요" className={secondaryBtn}>
            <Download size={16} strokeWidth={2} />
            명단 파일 업로드(CSV)
          </button>
          <button type="button" disabled title="데모에서는 자동 조회를 사용해요" className={secondaryBtn}>
            <UserPlus size={16} strokeWidth={2} />
            개별 추가
          </button>
        </div>
      </section>

      <section className="mt-8">
        {status === "idle" && (
          <div className="rounded-md border border-dashed border-hairline px-5 py-12 text-center">
            <p className="text-[14px] text-foreground">
              아직 불러온 대상자가 없어요.
            </p>
            <p className="mt-1 text-[13px] text-muted">
              연수과정을 선택하고 불러오면 이수 완료자가 여기에 표시돼요.
            </p>
          </div>
        )}
        {status === "loading" && <RosterSkeleton />}
        {status === "loaded" && (
          <RosterList
            reviewOpen={reviewOpen}
            onToggleReview={() => setReviewOpen((v) => !v)}
          />
        )}
        {status === "error" && (
          <div className="rounded-md border border-border-subtle px-5 py-14 text-center">
            <p className="text-[15px] text-foreground">
              이수 완료자를 불러오지 못했어요. 잠시 후 다시 시도해 주세요.
            </p>
            <button
              type="button"
              onClick={load}
              className="mt-3 rounded-sm text-[14px] font-medium text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            >
              다시 시도
            </button>
          </div>
        )}
      </section>

      <div className="mt-8 flex items-center justify-between border-t border-border-subtle pt-6">
        <Link
          href="/console/new"
          className="inline-flex h-11 items-center rounded-sm border border-hairline bg-canvas px-5 text-[14px] font-medium text-foreground transition-colors hover:bg-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
        >
          이전
        </Link>
        <button
          type="button"
          onClick={() => router.push("/console/new/publish")}
          disabled={status !== "loaded"}
          className="inline-flex h-11 items-center gap-1.5 rounded-sm bg-brand px-5 text-[15px] font-bold text-on-brand transition-colors hover:bg-brand-hover active:bg-brand-active focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand disabled:cursor-not-allowed disabled:bg-hairline disabled:text-disabled"
        >
          다음: 발급 &amp; 승인
          <ArrowRight size={18} strokeWidth={2.25} />
        </button>
      </div>
    </div>
  );
}
