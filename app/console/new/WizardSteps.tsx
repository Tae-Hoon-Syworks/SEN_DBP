import { Check } from "lucide-react";
import { WIZARD_STEPS, WIZARD_TOTAL } from "./wizard-steps";

/**
 * 발급 마법사 진행 인디케이터. current는 1-based(현재 단계).
 * 데스크톱은 4단계 전체를, 모바일은 "STEP n/4 · 라벨"로 축약한다.
 */
export function WizardSteps({ current }: { current: number }) {
  return (
    <div>
      <p className="text-[14px] md:hidden">
        <span className="font-bold text-brand">STEP {current}</span>
        <span className="text-caption"> / {WIZARD_TOTAL}</span>
        <span className="ml-2 font-medium text-foreground">
          {WIZARD_STEPS[current - 1]}
        </span>
      </p>

      <ol className="hidden items-center gap-2 md:flex">
        {WIZARD_STEPS.map((label, i) => {
          const step = i + 1;
          const isCurrent = step === current;
          const isDone = step < current;
          const isActive = isCurrent || isDone;
          return (
            <li key={label} className="flex items-center gap-2">
              <span
                className={`flex h-7 w-7 items-center justify-center rounded-full text-[14px] font-bold ${
                  isActive
                    ? "bg-brand text-on-brand"
                    : "bg-surface text-caption"
                }`}
              >
                {isDone ? <Check size={15} strokeWidth={2.5} /> : step}
              </span>
              <span
                className={`text-[14px] ${
                  isCurrent
                    ? "font-medium text-foreground"
                    : "text-caption"
                }`}
              >
                {label}
              </span>
              {step < WIZARD_TOTAL && (
                <span className="ml-1 h-px w-6 bg-hairline" aria-hidden />
              )}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
