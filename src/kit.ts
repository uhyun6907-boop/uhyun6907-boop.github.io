export { useState, useEffect, useLayoutEffect, useMemo, useRef } from "react";
const pal = { bg: { base: "#fff" }, text: { primary: "#111", secondary: "#444", tertiary: "#888", accent: "#16f" }, fill: { hover: "#eee", accentSubtle: "#e6efff" }, border: { subtle: "#eee", default: "#ddd" } };
const THEME = { kind: "light", ...pal, font: { family: "-apple-system, BlinkMacSystemFont, 'Apple SD Gothic Neo', 'Noto Sans KR', 'Segoe UI', Roboto, sans-serif", mono: "ui-monospace, Menlo, monospace" }, weight: { semibold: 600 }, radius: { md: 8, lg: 12, full: 9999 } };
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function useTheme(): any { return THEME; }
