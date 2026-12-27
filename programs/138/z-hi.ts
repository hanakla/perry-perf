import { createHistogram, PerformanceObserver } from "node:perf_hooks";
const seen: string[] = [];
const show = (name: string, f: () => any) => {
  let v: any;
  try { v = f(); } catch (e: any) { seen.push(name + "=throws " + (e.code ?? e.name)); return; }
  const k = typeof v;
  seen.push(name + "=" + (k === "object" && v !== null ? "object" + (Array.isArray(v) ? v.length : "") : k === "string" || k === "number" || k === "boolean" ? String(v).slice(0, 40) : k));
};
const hi = createHistogram(); show("hi.reset", () => hi.reset()); const po = new PerformanceObserver(() => {}); show("po.takeRecords", () => po.takeRecords().length); show("po.disconnect", () => po.disconnect());
const expected: string[] = ["hi.reset=undefined", "po.takeRecords=0", "po.disconnect=undefined"];
console.log('differs: ' + seen.filter((s) => !expected.includes(s)).join('; '));
