import { MessageChannel } from "node:worker_threads";
const seen: string[] = [];
const show = (name: string, f: () => any) => {
  let v: any;
  try { v = f(); } catch (e: any) { seen.push(name + "=throws " + (e.code ?? e.name)); return; }
  const k = typeof v;
  seen.push(name + "=" + (k === "object" && v !== null ? "object" + (Array.isArray(v) ? v.length : "") : k === "string" || k === "number" || k === "boolean" ? String(v).slice(0, 40) : k));
};
const ch = new MessageChannel(); show("port.start", () => ch.port1.start()); show("port.close", () => ch.port1.close());
const expected: string[] = ["port.start=undefined", "port.close=undefined"];
console.log('differs: ' + seen.filter((s) => !expected.includes(s)).join('; '));
