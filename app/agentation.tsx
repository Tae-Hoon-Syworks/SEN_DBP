"use client";

import { Agentation as AgentationToolbar } from "agentation";

/**
 * Agentation 실시간 주석 툴바.
 * 개발 환경에서만 렌더링되며, 프로덕션 빌드에는 포함되지 않습니다.
 */
export function Agentation() {
  if (process.env.NODE_ENV !== "development") {
    return null;
  }

  return <AgentationToolbar />;
}
