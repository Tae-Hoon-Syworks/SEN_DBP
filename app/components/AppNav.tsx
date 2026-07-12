"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Search } from "lucide-react";
import type { ReactNode } from "react";

/**
 * 앱 공통 상단 내비 — Coursera형 레이아웃(로고 + 검색 + 탭 + 우측 액션)을 차용하되
 * 색·타이포·문구는 SEN 톤(SEN Blue 단일 액센트, 존댓말)을 유지한다.
 * 학습자 포털·발급 콘솔·정책 대시보드가 각 영역의 탭 구성으로 이 chrome을 공유한다.
 * (공개 검증 페이지는 로그인 불필요 공개 페이지라 이 내비를 쓰지 않는다.)
 */

export type NavTab = { href: string; label: string; exact?: boolean };

export function AppNav({
  homeHref = "/",
  label,
  tabs,
  search = false,
  searchPlaceholder = "검색",
  right,
  navLabel = "주요 메뉴",
}: {
  homeHref?: string;
  label?: string;
  tabs: NavTab[];
  search?: boolean;
  searchPlaceholder?: string;
  right?: ReactNode;
  navLabel?: string;
}) {
  const pathname = usePathname();
  const isActive = (t: NavTab) =>
    t.exact ? pathname === t.href : pathname === t.href || pathname.startsWith(t.href + "/");

  return (
    <header className="sticky top-0 z-20 border-b border-border-subtle bg-canvas">
      <div className="mx-auto flex h-16 w-full max-w-[1080px] items-center gap-3 px-5 md:gap-4 md:px-6">
        <Link
          href={homeHref}
          className="flex shrink-0 items-baseline gap-2 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
        >
          <span className="text-[21px] font-bold tracking-tight text-brand md:text-[23px]">SEN배지</span>
          {label && (
            <span className="hidden text-[15px] font-medium text-foreground sm:inline">{label}</span>
          )}
        </Link>

        {search && (
          <form
            role="search"
            onSubmit={(e) => e.preventDefault()}
            className="relative ml-1 hidden min-w-0 flex-1 md:block"
          >
            <Search
              size={18}
              strokeWidth={2}
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-caption"
              aria-hidden
            />
            <input
              type="search"
              placeholder={searchPlaceholder}
              aria-label={searchPlaceholder}
              className="h-10 w-full max-w-[440px] rounded-full border border-hairline bg-surface pl-11 pr-4 text-[15px] text-foreground outline-none transition-colors placeholder:text-disabled focus:border-brand focus:bg-canvas focus:ring-2 focus:ring-brand"
            />
          </form>
        )}

        {right && (
          <div className="ml-auto flex shrink-0 flex-wrap items-center justify-end gap-1.5">
            {right}
          </div>
        )}
      </div>

      <div className="mx-auto w-full max-w-[1080px] px-5 md:px-6">
        <nav className="flex gap-4 overflow-x-auto md:gap-5" aria-label={navLabel}>
          {tabs.map((t) => {
            const active = isActive(t);
            return (
              <Link
                key={t.href}
                href={t.href}
                aria-current={active ? "page" : undefined}
                className={`-mb-px flex h-12 shrink-0 items-center border-b-[3px] text-[16px] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand md:text-[17px] ${
                  active
                    ? "border-brand font-bold text-brand"
                    : "border-transparent text-muted hover:text-foreground"
                }`}
              >
                {t.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
