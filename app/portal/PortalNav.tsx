"use client";

import { Bell, User } from "lucide-react";
import { AppNav, type NavTab } from "../components/AppNav";

/**
 * 학습자 포털 상단 내비 — 공통 AppNav에 포털 탭·검색·우측 액션을 얹은 얇은 래퍼.
 * 홈·성장 추천·포트폴리오·공개 검증을 잇는다.
 */

const tabs: NavTab[] = [
  { href: "/portal", label: "홈", exact: true },
  { href: "/portal/recommend", label: "성장 추천" },
  { href: "/portal/portfolio", label: "포트폴리오" },
  { href: "/verify", label: "공개 검증" },
];

export function PortalNav() {
  return (
    <AppNav
      homeHref="/portal"
      tabs={tabs}
      search
      searchPlaceholder="배지·연수·역량 검색"
      navLabel="포털 주요 메뉴"
      right={
        <>
          <span
            className="flex h-9 w-9 items-center justify-center rounded-full text-caption transition-colors hover:bg-surface"
            aria-hidden
          >
            <Bell size={20} strokeWidth={1.75} />
          </span>
          <span
            className="flex h-9 w-9 items-center justify-center rounded-full bg-surface text-muted"
            aria-hidden
          >
            <User size={18} strokeWidth={2} />
          </span>
        </>
      }
    />
  );
}
