import Link from "next/link";
import {
  ChevronRight,
  GraduationCap,
  Stamp,
  LineChart,
  RefreshCw,
  type LucideIcon,
} from "lucide-react";
import { SiteHeader } from "./components/SiteHeader";

/**
 * Screen S001 — 랜딩 / 데모 진입 (역할 선택)
 * 세 여정(교원·발급·정책)을 하나의 데모에서 시연하도록 진입 시점을 고르는 허브.
 * 데모 루프(발급 → 교원 활용 → 정책 환류 → 다시 교원)의 홈베이스.
 */

type Role = {
  id: string;
  href: string;
  icon: LucideIcon;
  title: string;
  description: string;
};

const roles: Role[] = [
  {
    id: "교원",
    href: "/portal",
    icon: GraduationCap,
    title: "교원",
    description: "내 배지와 성장 지도를 한눈에 확인하고, 다음 성장을 추천받아요.",
  },
  {
    id: "발급 담당자",
    href: "/console",
    icon: Stamp,
    title: "발급 담당자",
    description: "이수자에게 배지를 발급하고, 표준 크리덴셜로 공식 발행해요.",
  },
  {
    id: "정책 담당자",
    href: "/policy",
    icon: LineChart,
    title: "정책 담당자",
    description: "청 전체 성과를 대시보드로 조망하고, 연수 정책으로 환류해요.",
  },
];

function RoleCard({ role }: { role: Role }) {
  const Icon = role.icon;
  return (
    <Link
      href={role.href}
      className="group flex flex-col rounded-lg border border-border-subtle bg-canvas p-6 transition-shadow duration-150 ease-in-out hover:shadow-[var(--shadow-subtle)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
    >
      <span className="flex h-12 w-12 items-center justify-center rounded-md bg-surface text-foreground">
        <Icon size={24} strokeWidth={1.75} />
      </span>
      <h3 className="mt-5 text-[17px] font-bold leading-[1.41] text-foreground">
        {role.title}
      </h3>
      <p className="mt-1.5 flex-1 text-[14px] leading-[1.55] text-muted">
        {role.description}
      </p>
      <span className="mt-6 inline-flex items-center gap-1 text-[14px] font-medium text-brand">
        살펴보기
        <ChevronRight
          size={16}
          strokeWidth={2}
          className="transition-transform duration-150 ease-in-out group-hover:translate-x-0.5"
        />
      </span>
    </Link>
  );
}

export default function Home() {
  return (
    <div className="flex flex-1 flex-col">
      <SiteHeader />
      <main className="mx-auto w-full max-w-[1080px] px-5 md:px-6">
        <section className="pt-16 pb-10 md:pt-24 md:pb-14">
          <h1 className="max-w-[38rem] text-[26px] font-bold leading-[1.38] tracking-[-0.4px] text-foreground md:text-[32px]">
            교원·학생·교직원의 성장을 한곳에 모으고,
            <br className="hidden sm:block" /> 서울시교육청이 공식 인증합니다.
          </h1>
        </section>

        <section>
          <h2 className="text-[15px] font-medium text-muted">
            어떤 시점으로 살펴볼까요?
          </h2>
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {roles.map((role) => (
              <RoleCard key={role.id} role={role} />
            ))}
          </div>
        </section>

        <section className="mt-10 mb-16">
          <div className="flex items-center gap-2.5 rounded-md bg-surface-dim px-4 py-3">
            <RefreshCw
              size={16}
              strokeWidth={2}
              className="shrink-0 text-caption"
              aria-hidden
            />
            <p className="text-[13px] leading-[1.5] text-muted">
              데모는{" "}
              <span className="font-medium text-foreground">
                발급 → 교원 활용 → 정책 환류 → 다시 교원
              </span>{" "}
              순서로 이어져요. 어느 시점에서 시작해도 괜찮아요.
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}
