import type { CSSProperties } from "react";

// Sets the --delay CSS variable used by the .enter animation class.
export const delay = (ms: number) => ({ "--delay": `${ms}ms` }) as CSSProperties;