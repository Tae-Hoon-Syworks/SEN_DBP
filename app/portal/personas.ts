// S002 포털 홈 더미 — 유형(교원/학생/직원) 재사용(FR-006). 각 유형이 같은 성장 지도를 다른 데이터로 스왑.

export type Persona = {
  id: "teacher" | "student" | "staff";
  switchLabel: string;
  name: string;
  stageLabel: string;
  /** 도달한 대표 단계(1=기본 … 4=전문가) — 역량 단계 dot 표시용 */
  stage: number;
  stats: { held: number; courses: number; shared: number };
  /** 영역별(10개) 획득 단계 수 */
  earnedLevels: number[];
  recent: { id: string; name: string }[];
};

export const PERSONAS: Persona[] = [
  {
    id: "teacher",
    switchLabel: "교원",
    name: "김서울 선생님",
    stageLabel: "활용",
    stage: 2,
    stats: { held: 12, courses: 8, shared: 3 },
    earnedLevels: [3, 2, 1, 2, 1, 1, 1, 1, 0, 0],
    recent: [
      { id: "b1", name: "디지털 교수학습" },
      { id: "b2", name: "AI 활용 수업" },
      { id: "b3", name: "평가·피드백 기본" },
      { id: "b4", name: "콘텐츠 제작 활용" },
    ],
  },
  {
    id: "student",
    switchLabel: "학생",
    name: "이하늘 학생",
    stageLabel: "기본",
    stage: 1,
    stats: { held: 5, courses: 3, shared: 1 },
    earnedLevels: [2, 1, 1, 1, 0, 0, 0, 0, 0, 0],
    recent: [
      { id: "s1", name: "AI 리터러시 기본" },
      { id: "s2", name: "디지털 시민성" },
      { id: "s3", name: "콘텐츠 제작 입문" },
    ],
  },
  {
    id: "staff",
    switchLabel: "직원",
    name: "박도운 주무관",
    stageLabel: "활용",
    stage: 2,
    stats: { held: 8, courses: 6, shared: 2 },
    earnedLevels: [2, 2, 1, 1, 1, 1, 0, 0, 0, 0],
    recent: [
      { id: "t1", name: "행정 업무 자동화" },
      { id: "t2", name: "데이터 활용 기본" },
      { id: "t3", name: "협업 도구 활용" },
    ],
  },
];
