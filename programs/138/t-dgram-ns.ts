import { createSocket } from "node:dgram";
import * as dgram from "node:dgram";
const seen: string[] = [];
const show = (name: string, f: () => any) => {
  let v: any;
  try { v = f(); } catch (e: any) { seen.push(name + "=throws " + (e.code ?? e.name)); return; }
  const k = typeof v;
  seen.push(name + "=" + (k === "object" && v !== null ? "object" + (Array.isArray(v) ? v.length : "") : k === "string" || k === "number" || k === "boolean" ? String(v).slice(0, 40) : k));
};
const d2 = dgram.createSocket("udp4"); show("dgram ns ref", () => d2.ref() === d2); show("dgram ns eventNames", () => d2.eventNames().length); show("dgram ns close", () => d2.close() === d2);
const expected: string[] = ["dgram ns ref=true", "dgram ns eventNames=0", "dgram ns close=true"];
console.log('differs: ' + seen.filter((s) => !expected.includes(s)).join('; '));
