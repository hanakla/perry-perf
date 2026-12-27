import { Server } from "node:net";
import * as tls from "node:tls";
const seen: string[] = [];
const show = (name: string, f: () => any) => {
  let v: any;
  try { v = f(); } catch (e: any) { seen.push(name + "=throws " + (e.code ?? e.name)); return; }
  const k = typeof v;
  seen.push(name + "=" + (k === "object" && v !== null ? "object" + (Array.isArray(v) ? v.length : "") : k === "string" || k === "number" || k === "boolean" ? String(v).slice(0, 40) : k));
};
const t = tls.createServer(); show("tls.Server _getServerData", () => Object.keys((t as any)._getServerData()).join()); show("tls.Server getTicketKeys", () => t.getTicketKeys().length); show("tls.Server address", () => t.address()); show("tls.Server getMaxListeners", () => t.getMaxListeners());
const expected: string[] = ["tls.Server _getServerData=ticketKeys", "tls.Server getTicketKeys=48", "tls.Server address=object", "tls.Server getMaxListeners=10"];
console.log('differs: ' + seen.filter((s) => !expected.includes(s)).join('; '));
