import { Session } from "node:inspector";
const seen: string[] = [];
const show = (name: string, f: () => any) => {
  let v: any;
  try { v = f(); } catch (e: any) { seen.push(name + "=throws " + (e.code ?? e.name)); return; }
  const k = typeof v;
  seen.push(name + "=" + (k === "object" && v !== null ? "object" + (Array.isArray(v) ? v.length : "") : k === "string" || k === "number" || k === "boolean" ? String(v).slice(0, 40) : k));
};
const ses = new Session(); show("ins.connect", () => ses.connect()); show("ins.disconnect", () => ses.disconnect()); show("ins.eventNames", () => ses.eventNames().length);
const expected: string[] = ["ins.connect=undefined", "ins.disconnect=undefined", "ins.eventNames=0"];
console.log('differs: ' + seen.filter((s) => !expected.includes(s)).join('; '));
