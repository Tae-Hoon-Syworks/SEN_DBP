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
};
