// S003 배지 상세 더미 — 본인 시점(전체 필드 노출).

export const badgeDetail = {
  name: "디지털 교수학습",
  level: "활용",
  area: "AI·디지털",
  issuer: "서울특별시교육청",
  recipient: "김서울",
  issuedOn: "2026-05-20",
  validity: "없음",
  expiredOn: "2026-06-30", // 만료 상태 미리보기용
  criteria: "해당 연수 15h 이수 + 수업 적용 과제",
  standard: "Open Badges 3.0 / W3C VC",
  verifyUrl: "sen-badge.kr/verify/3b9a-7f21",
  evidence: [
    { id: "e1", name: "이수증.pdf" },
    { id: "e2", name: "수업적용_보고서.pdf" },
  ],
  /** 얻게 되는 역량(Coursera 'Skills you'll gain' 레이아웃 차용) */
  skills: ["디지털 수업 설계", "학습 콘텐츠 제작", "에듀테크 도구 활용", "AI 보조 수업"],
  /** 이 배지로 이어지는 다음 단계(Coursera 학습 경로 캐러셀) */
  nextPath: [
    { label: "디지털 교수학습", kind: "done" as const },
    { label: "AI 기반 평가 실습", kind: "current" as const },
    { label: "데이터 기반 피드백", kind: "next" as const },
  ],
};
