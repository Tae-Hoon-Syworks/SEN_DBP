// S009 발급 & 승인·표준 발행 더미 — 대상 수치와 OB3.0/W3C VC 크리덴셜 미리보기.

export const PUBLISH = {
  badgeName: "AI·디지털 기본과정 이수",
  matched: 128, // S008 자동 조회 매칭 인원
  duplicates: 2, // 이미 발급되어 제외되는 인원(중복 발급 감지)
  target: 126, // 실제 발급 대상 = matched - duplicates
  approver: "연수기획팀장",
};

// 미리보기(요약) — 핵심 표준 필드만.
export const CREDENTIAL_COMPACT = `{
  "type": ["VerifiableCredential", "OpenBadgeCredential"],
  "issuer": { "name": "서울특별시교육청" },
  "credentialSubject": {
    "achievement": { "name": "AI·디지털 기본과정 이수" }
  }
}`;

// 전체 보기 — OB3.0/W3C VC 구조 반영.
export const CREDENTIAL_FULL = `{
  "@context": [
    "https://www.w3.org/ns/credentials/v2",
    "https://purl.imsglobal.org/spec/ob/v3p0/context-3.0.3.json"
  ],
  "id": "https://sen-badge.kr/credentials/8f2a-c41d",
  "type": ["VerifiableCredential", "OpenBadgeCredential"],
  "issuer": {
    "id": "did:web:sen.go.kr",
    "type": ["Profile"],
    "name": "서울특별시교육청"
  },
  "validFrom": "2026-07-12T09:00:00+09:00",
  "credentialSubject": {
    "type": ["AchievementSubject"],
    "achievement": {
      "id": "https://sen-badge.kr/achievements/ai-basic",
      "type": ["Achievement"],
      "name": "AI·디지털 기본과정 이수",
      "criteria": {
        "narrative": "연수 15h 이수 + 성찰일지 제출"
      }
    }
  }
}`;
