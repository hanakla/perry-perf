import { Script } from "node:vm";
const seen: string[] = [];
const show = (name: string, f: () => any) => {
  let v: any;
  try { v = f(); } catch (e: any) { seen.push(name + "=throws " + (e.code ?? e.name)); return; }
  const k = typeof v;
  seen.push(name + "=" + (k === "object" && v !== null ? "object" + (Array.isArray(v) ? v.length : "") : k === "string" || k === "number" || k === "boolean" ? String(v).slice(0, 40) : k));
};
const sc = new Script("1+1"); show("sc.runInThisContext", () => sc.runInThisContext());
const expected: string[] = ["sc.runInThisContext=2"];
console.log('differs: ' + seen.filter((s) => !expected.includes(s)).join('; '));
