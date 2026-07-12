"use client";

import { useState } from "react";
import { CREDENTIAL_COMPACT, CREDENTIAL_FULL } from "./credential";

export function CredentialPreview() {
  const [open, setOpen] = useState(false);

  return (
    <div className="overflow-hidden rounded-md border border-border-subtle bg-surface-dim">
      <div className="flex items-center justify-between border-b border-border-subtle px-4 py-2.5">
        <span className="text-[14px] font-medium text-foreground">크리덴셜 미리보기</span>
        <span className="text-[13px] text-muted">Open Badges 3.0 / W3C VC</span>
      </div>
      <pre className="max-h-72 overflow-auto px-4 py-3 font-mono text-[13px] leading-relaxed text-foreground">
        {open ? CREDENTIAL_FULL : CREDENTIAL_COMPACT}
      </pre>
      <div className="border-t border-border-subtle px-4 py-2">
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          className="rounded-sm text-[14px] font-medium text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
        >
          {open ? "접기" : "전체 보기"}
        </button>
      </div>
    </div>
  );
}
