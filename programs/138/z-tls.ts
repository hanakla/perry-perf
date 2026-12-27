import { createServer as createTls } from "node:tls";
const seen: string[] = [];
const show = (name: string, f: () => any) => {
  let v: any;
  try { v = f(); } catch (e: any) { seen.push(name + "=throws " + (e.code ?? e.name)); return; }
  const k = typeof v;
  seen.push(name + "=" + (k === "object" && v !== null ? "object" + (Array.isArray(v) ? v.length : "") : k === "string" || k === "number" || k === "boolean" ? String(v).slice(0, 40) : k));
};
const tls = createTls(); show("tls.address", () => tls.address()); show("tls.ref", () => tls.ref() === tls); show("tls.unref", () => tls.unref() === tls); show("tls.getTicketKeys", () => tls.getTicketKeys().length); show("tls.getMax", () => tls.getMaxListeners());
const expected: string[] = ["tls.address=object", "tls.ref=true", "tls.unref=true", "tls.getTicketKeys=48", "tls.getMax=10"];
console.log('differs: ' + seen.filter((s) => !expected.includes(s)).join('; '));
