// 새 배지 발급 4단계 마법사 스텝 정의 — S007~S009에서 공유.
export const WIZARD_STEPS = [
  "배지 설계", // 1 · S007
  "대상자 등록", // 2 · S008
  "발급 & 승인", // 3 · S009
  "발행 완료", // 4 · S009 발행 결과
] as const;

export const WIZARD_TOTAL = WIZARD_STEPS.length;
