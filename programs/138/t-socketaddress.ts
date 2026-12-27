import { SocketAddress } from "node:net";
const seen: string[] = [];
const show = (name: string, f: () => any) => {
  let v: any;
  try { v = f(); } catch (e: any) { seen.push(name + "=throws " + (e.code ?? e.name)); return; }
  const k = typeof v;
  seen.push(name + "=" + (k === "object" && v !== null ? "object" + (Array.isArray(v) ? v.length : "") : k === "string" || k === "number" || k === "boolean" ? String(v).slice(0, 40) : k));
};
const sa = new SocketAddress(); show("SocketAddress toJSON", () => (sa as any).toJSON().address); show("SocketAddress toString", () => sa.toString());
const expected: string[] = ["SocketAddress toJSON=127.0.0.1", "SocketAddress toString=[object Object]"];
console.log('differs: ' + seen.filter((s) => !expected.includes(s)).join('; '));
