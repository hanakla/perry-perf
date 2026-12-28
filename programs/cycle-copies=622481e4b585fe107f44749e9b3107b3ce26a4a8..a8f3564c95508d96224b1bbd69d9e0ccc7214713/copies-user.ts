import { viaMap, viaArrow, viaRead, viaLet } from "./copies.ts";
const t = (f: () => any): string => { try { return String(f()); } catch (e) { return (e as Error).name[0]; } };
export function early() { return [t(viaMap), t(viaArrow), t(viaRead), t(viaLet)].join(" "); }
export const seen = early();
