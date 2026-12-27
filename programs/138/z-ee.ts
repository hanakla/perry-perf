import { EventEmitter } from "node:events";
const seen: string[] = [];
const show = (name: string, f: () => any) => {
  let v: any;
  try { v = f(); } catch (e: any) { seen.push(name + "=throws " + (e.code ?? e.name)); return; }
  const k = typeof v;
  seen.push(name + "=" + (k === "object" && v !== null ? "object" + (Array.isArray(v) ? v.length : "") : k === "string" || k === "number" || k === "boolean" ? String(v).slice(0, 40) : k));
};
const ee = new EventEmitter(); show("ee.eventNames", () => ee.eventNames()); show("ee.getMaxListeners", () => ee.getMaxListeners()); show("ee.removeAllListeners", () => ee.removeAllListeners() === ee);
const expected: string[] = ["ee.eventNames=object0", "ee.getMaxListeners=10", "ee.removeAllListeners=true"];
console.log('differs: ' + seen.filter((s) => !expected.includes(s)).join('; '));
