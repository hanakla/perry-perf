// A library: builtins in top-level consts, used in exported functions, and an import.
import { scale } from "./scale.ts";
const isArray = Array.isArray;
const keys = Object.keys;
const hasOwn = Object.hasOwn;
const stringify = JSON.stringify;
export function isList(v: unknown) { return isArray(v); }
export function countKeys(o: object) { return keys(o).length; }
export function joinKeys(o: object) { return keys(o).join(""); }
export function mapKeys(o: object) { return keys(o).map((k) => k + "=").join("&"); }
export function has(o: object, k: string) { return hasOwn(o, k); }
export function depth(v: unknown): number { return isArray(v) ? 1 + depth((v as unknown[])[0]) : 0; }
export function countLists(vs: unknown[]) { let t = 0; for (let i = 0; i < vs.length; i++) if (isArray(vs[i])) t++; return scale(t); }
export function onlyLists(vs: unknown[]) { return vs.filter((v) => isArray(v)).length; }
export const isListArrow = (v: unknown) => isArray(v);
export class Counter { n = 0; add(v: unknown) { if (isArray(v)) this.n += 1; else this.n += 2; return this.n; } }
export function text(o: object) { return stringify(o); }
