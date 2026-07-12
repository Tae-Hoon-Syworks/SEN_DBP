// S008 대상자 등록 더미 — 연수 시스템 연계 조회 결과(더미 응답).

export type Recipient = { id: string; name: string; org: string };
export type Unmatched = { id: string; name: string; reason: string };

export const COURSES = [
  { value: "ai-basic-2026", label: "2026 AI·디지털 기본과정" },
  { value: "assessment-2026", label: "평가·피드백 심화과정" },
  { value: "content-2026", label: "디지털 콘텐츠 제작 입문" },
];

/** 자동 조회로 매칭된 이수 완료자 총원 */
export const MATCHED_TOTAL = 128;

/** 목록 미리보기용 대표 표본(전체 128명 중 일부) */
export const matchedSample: Recipient[] = [
  { id: "r1", name: "김서울", org: "서울반포초" },
  { id: "r2", name: "이한강", org: "서울여의도중" },
  { id: "r3", name: "박노원", org: "서울상계고" },
  { id: "r4", name: "최관악", org: "서울봉천초" },
  { id: "r5", name: "정서초", org: "서울서초중" },
  { id: "r6", name: "강마포", org: "서울공덕초" },
  { id: "r7", name: "윤성북", org: "서울정릉중" },
  { id: "r8", name: "임강동", org: "서울천호고" },
  { id: "r9", name: "한도봉", org: "서울창동초" },
  { id: "r10", name: "오은평", org: "서울응암중" },
  { id: "r11", name: "신중구", org: "서울신당초" },
  { id: "r12", name: "서양천", org: "서울목동고" },
];

/** 인사 정보와 매칭되지 않아 본 발급에서 분리되는 인원 */
export const unmatched: Unmatched[] = [
  { id: "u1", name: "김하늬", reason: "인사번호 불일치" },
  { id: "u2", name: "이바다", reason: "이수 기록 확인 필요" },
];
