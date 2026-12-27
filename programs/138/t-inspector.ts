import { Session } from "node:inspector";
const seen: string[] = [];
const show = (name: string, f: () => any) => {
  let v: any;
  try { v = f(); } catch (e: any) { seen.push(name + "=throws " + (e.code ?? e.name)); return; }
  const k = typeof v;
  seen.push(name + "=" + (k === "object" && v !== null ? "object" + (Array.isArray(v) ? v.length : "") : k === "string" || k === "number" || k === "boolean" ? String(v).slice(0, 40) : k));
};
const i = new Session(); show("inspector eventNames", () => i.eventNames().length); show("inspector getMaxListeners", () => i.getMaxListeners()); show("inspector connect", () => i.connect()); show("inspector disconnect", () => i.disconnect());
const expected: string[] = ["inspector eventNames=0", "inspector getMaxListeners=10", "inspector connect=undefined", "inspector disconnect=undefined"];
console.log('differs: ' + seen.filter((s) => !expected.includes(s)).join('; '));
