import { createHmac } from "node:crypto";
const seen: string[] = [];
const show = (name: string, f: () => any) => {
  let v: any;
  try { v = f(); } catch (e: any) { seen.push(name + "=throws " + (e.code ?? e.name)); return; }
  const k = typeof v;
  seen.push(name + "=" + (k === "object" && v !== null ? "object" + (Array.isArray(v) ? v.length : "") : k === "string" || k === "number" || k === "boolean" ? String(v).slice(0, 40) : k));
};
const hmac = createHmac("sha256", "k"); show("hmac.digest", () => hmac.digest().length);
const expected: string[] = ["hmac.digest=32"];
console.log('differs: ' + seen.filter((s) => !expected.includes(s)).join('; '));
