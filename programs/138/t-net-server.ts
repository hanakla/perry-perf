import { Server } from "node:net";
const seen: string[] = [];
const show = (name: string, f: () => any) => {
  let v: any;
  try { v = f(); } catch (e: any) { seen.push(name + "=throws " + (e.code ?? e.name)); return; }
  const k = typeof v;
  seen.push(name + "=" + (k === "object" && v !== null ? "object" + (Array.isArray(v) ? v.length : "") : k === "string" || k === "number" || k === "boolean" ? String(v).slice(0, 40) : k));
};
const n = new Server(); show("net.Server address", () => n.address()); show("net.Server ref", () => n.ref() === n); show("net.Server eventNames", () => n.eventNames().length); show("net.Server close", () => n.close() === n);
const expected: string[] = ["net.Server address=object", "net.Server ref=true", "net.Server eventNames=0", "net.Server close=true"];
console.log('differs: ' + seen.filter((s) => !expected.includes(s)).join('; '));
