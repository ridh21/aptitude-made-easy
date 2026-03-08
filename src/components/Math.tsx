"use client";

import katex from "katex";
import { useMemo } from "react";

interface MathProps {
  tex: string;
  display?: boolean;
}

export default function MathFormula({ tex, display = true }: MathProps) {
  const html = useMemo(() => {
    try {
      return katex.renderToString(tex, {
        displayMode: display,
        throwOnError: false,
        trust: true,
      });
    } catch {
      return tex;
    }
  }, [tex, display]);

  return (
    <span
      dangerouslySetInnerHTML={{ __html: html }}
      className="katex-wrapper"
    />
  );
}
