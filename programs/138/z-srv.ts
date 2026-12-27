import { createServer } from "node:http";
const seen: string[] = [];
const show = (name: string, f: () => any) => {
  let v: any;
  try { v = f(); } catch (e: any) { seen.push(name + "=throws " + (e.code ?? e.name)); return; }
  const k = typeof v;
  seen.push(name + "=" + (k === "object" && v !== null ? "object" + (Array.isArray(v) ? v.length : "") : k === "string" || k === "number" || k === "boolean" ? String(v).slice(0, 40) : k));
};
const srv = createServer(); show("srv.address", () => srv.address()); show("srv.ref", () => srv.ref() === srv); show("srv.unref", () => srv.unref() === srv); show("srv.eventNames", () => srv.eventNames().length > 0); show("srv.closeAll", () => srv.closeAllConnections()); show("srv.closeIdle", () => srv.closeIdleConnections()); show("srv.getMax", () => srv.getMaxListeners());
const expected: string[] = ["srv.address=object", "srv.ref=true", "srv.unref=true", "srv.eventNames=true", "srv.closeAll=undefined", "srv.closeIdle=undefined", "srv.getMax=10"];
console.log('differs: ' + seen.filter((s) => !expected.includes(s)).join('; '));
