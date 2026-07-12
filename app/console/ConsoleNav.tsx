"use client";

import { Settings } from "lucide-react";
import { AppNav, type NavTab } from "../components/AppNav";

/**
 * 발급 콘솔 상단 내비 — 공통 AppNav에 콘솔 탭·검색·담당자/설정을 얹은 래퍼.
 * 발급 현황과 새 배지 발급을 잇는다.
 */

const tabs: NavTab[] = [
  { href: "/console", label: "발급 현황", exact: true },
  { href: "/console/new", label: "새 배지 발급" },
];

export function ConsoleNav() {
  return (
    <AppNav
      homeHref="/"
      label="콘솔"
      tabs={tabs}
      search
      searchPlaceholder="배치·연수 검색"
      navLabel="콘솔 주요 메뉴"
      right={
        <>
          <span className="hidden text-[14px] text-muted sm:inline">발급 담당자 · 연수기획팀</span>
          <button
            type="button"
            aria-label="설정"
            className="flex h-9 w-9 items-center justify-center rounded-full text-caption transition-colors hover:bg-surface hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
          >
            <Settings size={20} strokeWidth={1.75} />
          </button>
        </>
      }
    />
  );
}
