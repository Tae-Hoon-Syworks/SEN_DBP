// S007 배지 설계 더미 — 템플릿·옵션·폼 타입. 4단계 × 내용 영역 프레임(현행 파일럿 재사용).

export type Option = { value: string; label: string };

export const AREAS: Option[] = [
  { value: "ai", label: "AI·디지털" },
  { value: "assessment", label: "평가·피드백" },
  { value: "content", label: "디지털 콘텐츠" },
  { value: "design", label: "수업 설계" },
  { value: "guidance", label: "생활·상담" },
  { value: "data", label: "교육 데이터" },
];

export const LEVELS: Option[] = [
  { value: "basic", label: "기본" },
  { value: "apply", label: "활용" },
  { value: "deep", label: "심화" },
  { value: "expert", label: "전문가" },
];

export const VALIDITY: Option[] = [
  { value: "none", label: "없음" },
  { value: "1y", label: "1년" },
  { value: "3y", label: "3년" },
];

export type BadgeForm = {
  name: string;
  area: string;
  level: string;
  criteria: string;
  validity: string;
  evidence: string;
};

export type Template = {
  id: string;
  label: string;
  form: BadgeForm;
};

export const TEMPLATES: Template[] = [
  {
    id: "ai-basic",
    label: "AI·디지털 기본",
    form: {
      name: "AI·디지털 기본과정 이수",
      area: "ai",
      level: "basic",
      criteria: "연수 15h 이수 + 성찰일지 제출",
      validity: "none",
      evidence: "이수증",
    },
  },
  {
    id: "assessment-apply",
    label: "평가·피드백 활용",
    form: {
      name: "평가·피드백 활용 배지",
      area: "assessment",
      level: "apply",
      criteria: "연수 24h 이수 + 수업 적용 과제",
      validity: "none",
      evidence: "이수증, 수업적용 보고서",
    },
  },
  {
    id: "content-deep",
    label: "디지털 콘텐츠 제작 심화",
    form: {
      name: "디지털 콘텐츠 제작 심화 배지",
      area: "content",
      level: "deep",
      criteria: "연수 30h 이수 + 콘텐츠 산출물 제출",
      validity: "none",
      evidence: "이수증, 산출물",
    },
  },
];

export const EMPTY_FORM: BadgeForm = {
  name: "",
  area: "ai",
  level: "basic",
  criteria: "",
  validity: "none",
  evidence: "",
};

export function areaLabel(value: string) {
  return AREAS.find((a) => a.value === value)?.label ?? value;
}

export function levelLabel(value: string) {
  return LEVELS.find((l) => l.value === value)?.label ?? value;
}
