import { Socket } from "node:net";
import { Socket as DgramSocket } from "node:dgram";
import * as dgram from "node:dgram";
const seen: string[] = [];
const show = (name: string, f: () => any) => {
  let v: any;
  try { v = f(); } catch (e: any) { seen.push(name + "=throws " + (e.code ?? e.name)); return; }
  const k = typeof v;
  seen.push(name + "=" + (k === "object" && v !== null ? "object" + (Array.isArray(v) ? v.length : "") : k === "string" || k === "number" || k === "boolean" ? String(v).slice(0, 40) : k));
};
const d3 = new DgramSocket("udp4"); show("dgram.Socket unref", () => d3.unref() === d3); show("dgram.Socket close", () => d3.close() === d3);
const expected: string[] = ["dgram.Socket unref=true", "dgram.Socket close=true"];
console.log('differs: ' + seen.filter((s) => !expected.includes(s)).join('; '));
