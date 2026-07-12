import { Award, BadgeCheck } from "lucide-react";
import { verifyBadge } from "./data";

/**
 * 검증된(또는 만료된) 배지의 표준 필드 record. provenance(발행기관·수령자·발행일·유효성)가 시각 중심.
 * expired=true면 유효 상태를 "만료"로 표시한다.
 */
export function VerifiedRecord({ expired = false }: { expired?: boolean }) {
  return (
    <div>
      <div className="flex items-center gap-4">
        <span
          className="flex h-16 w-16 shrink-0 items-center justify-center rounded-md bg-brand text-on-brand"
          aria-hidden
        >
          <Award size={30} strokeWidth={1.75} />
        </span>
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="text-[17px] font-bold leading-[1.4] text-foreground">
              {verifyBadge.name}
            </h1>
            {expired ? (
              <span className="rounded-sm bg-error px-1.5 py-0.5 text-[12px] font-bold text-on-brand">
                만료
              </span>
            ) : (
              <span className="rounded-sm border border-brand px-1.5 py-0.5 text-[12px] font-medium text-brand">
                유효
              </span>
            )}
          </div>
          <p className="mt-0.5 text-[13px] text-muted">
            {verifyBadge.level} 단계 · {verifyBadge.area} 영역
          </p>
        </div>
      </div>

      <dl className="mt-6 space-y-3">
        <div className="flex justify-between gap-4 border-t border-border-subtle pt-3">
          <dt className="shrink-0 text-[13px] text-muted">발행기관</dt>
          <dd className="flex items-center gap-1 text-right text-[14px] font-medium text-foreground">
            {verifyBadge.issuer}
            <BadgeCheck size={15} strokeWidth={2} className="text-brand" aria-label="검증된 발행자" />
          </dd>
        </div>
        <div className="flex justify-between gap-4 border-t border-border-subtle pt-3">
          <dt className="shrink-0 text-[13px] text-muted">수령자</dt>
          <dd className="text-right text-[14px] text-foreground">{verifyBadge.recipient}</dd>
        </div>
        <div className="flex justify-between gap-4 border-t border-border-subtle pt-3">
          <dt className="shrink-0 text-[13px] text-muted">발행일</dt>
          <dd className="text-right text-[14px] text-foreground">{verifyBadge.issuedOn}</dd>
        </div>
        <div className="flex justify-between gap-4 border-t border-border-subtle pt-3">
          <dt className="shrink-0 text-[13px] text-muted">취득조건</dt>
          <dd className="text-right text-[14px] text-foreground">{verifyBadge.criteria}</dd>
        </div>
      </dl>

      <p className="mt-4 text-[12px] text-caption">개인 식별정보는 최소만 표시됩니다.</p>
    </div>
  );
}
