import { createSocket } from "node:dgram";
const seen: string[] = [];
const show = (name: string, f: () => any) => {
  let v: any;
  try { v = f(); } catch (e: any) { seen.push(name + "=throws " + (e.code ?? e.name)); return; }
  const k = typeof v;
  seen.push(name + "=" + (k === "object" && v !== null ? "object" + (Array.isArray(v) ? v.length : "") : k === "string" || k === "number" || k === "boolean" ? String(v).slice(0, 40) : k));
};
const d = createSocket("udp4"); show("dgram unref", () => d.unref() === d); show("dgram eventNames", () => d.eventNames().length); show("dgram getMaxListeners", () => d.getMaxListeners()); show("dgram getSendQueueSize", () => d.getSendQueueSize()); show("dgram close", () => d.close() === d);
const expected: string[] = ["dgram unref=true", "dgram eventNames=0", "dgram getMaxListeners=10", "dgram getSendQueueSize=0", "dgram close=true"];
console.log('differs: ' + seen.filter((s) => !expected.includes(s)).join('; '));
