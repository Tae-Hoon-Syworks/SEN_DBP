import Link from "next/link";

/**
 * SEN배지 워드마크. SEN Blue 단색 letterform — 그라데이션·라인·리컬러 금지(DESIGN §1).
 * href 기본값은 데모 홈(S001).
 */
export function Wordmark({ href = "/" }: { href?: string }) {
  return (
    <Link
      href={href}
      className="rounded-sm text-[22px] font-bold leading-none tracking-tight text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
      aria-label="SEN배지 데모 홈"
    >
      SEN배지
    </Link>
  );
}
