import { MessageChannel } from "node:worker_threads";
const seen: string[] = [];
const show = (name: string, f: () => any) => {
  let v: any;
  try { v = f(); } catch (e: any) { seen.push(name + "=throws " + (e.code ?? e.name)); return; }
  const k = typeof v;
  seen.push(name + "=" + (k === "object" && v !== null ? "object" + (Array.isArray(v) ? v.length : "") : k === "string" || k === "number" || k === "boolean" ? String(v).slice(0, 40) : k));
};
const c = new MessageChannel(); show("MessagePort unref", () => c.port1.unref()); show("MessagePort ref", () => c.port1.ref()); show("MessagePort eventNames", () => (c.port1 as any).eventNames().length); show("MessagePort close", () => c.port1.close());
const expected: string[] = ["MessagePort unref=undefined", "MessagePort ref=undefined", "MessagePort eventNames=2", "MessagePort close=undefined"];
console.log('differs: ' + seen.filter((s) => !expected.includes(s)).join('; '));
