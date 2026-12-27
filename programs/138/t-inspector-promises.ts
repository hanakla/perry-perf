import { Session as PromiseSession } from "node:inspector/promises";
const seen: string[] = [];
const show = (name: string, f: () => any) => {
  let v: any;
  try { v = f(); } catch (e: any) { seen.push(name + "=throws " + (e.code ?? e.name)); return; }
  const k = typeof v;
  seen.push(name + "=" + (k === "object" && v !== null ? "object" + (Array.isArray(v) ? v.length : "") : k === "string" || k === "number" || k === "boolean" ? String(v).slice(0, 40) : k));
};
const ip = new PromiseSession(); show("inspector/promises connect", () => ip.connect()); show("inspector/promises eventNames", () => ip.eventNames().length); show("inspector/promises disconnect", () => ip.disconnect());
const expected: string[] = ["inspector/promises connect=undefined", "inspector/promises eventNames=0", "inspector/promises disconnect=undefined"];
console.log('differs: ' + seen.filter((s) => !expected.includes(s)).join('; '));
