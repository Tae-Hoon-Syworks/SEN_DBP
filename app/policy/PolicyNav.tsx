"use client";

import type { ReactNode } from "react";
import { AppNav, type NavTab } from "../components/AppNav";

/**
 * 정책 대시보드 상단 내비 — 공통 AppNav에 정책 4개 뷰 탭을 얹은 래퍼.
 * 개요 · 참여 분석 · 역량 성장 · 수요 예측을 자유롭게 오갈 수 있게 한다(기존 선형 백링크 대체).
 * right에는 각 화면의 맥락 컨트롤(필터·기간·내보내기)을 넘긴다.
 */

const tabs: NavTab[] = [
  { href: "/policy", label: "개요", exact: true },
  { href: "/policy/drilldown", label: "참여 분석" },
  { href: "/policy/growth", label: "역량 성장" },
  { href: "/policy/forecast", label: "수요 예측" },
];

export function PolicyNav({ right }: { right?: ReactNode }) {
  return <AppNav homeHref="/" label="정책" tabs={tabs} navLabel="정책 주요 메뉴" right={right} />;
}
