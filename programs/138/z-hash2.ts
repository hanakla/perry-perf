import { Hash } from "node:crypto";
const seen: string[] = [];
const show = (name: string, f: () => any) => {
  let v: any;
  try { v = f(); } catch (e: any) { seen.push(name + "=throws " + (e.code ?? e.name)); return; }
  const k = typeof v;
  seen.push(name + "=" + (k === "object" && v !== null ? "object" + (Array.isArray(v) ? v.length : "") : k === "string" || k === "number" || k === "boolean" ? String(v).slice(0, 40) : k));
};
const hash2 = new Hash("sha1"); show("hash2.digest", () => hash2.digest().length);
const expected: string[] = ["hash2.digest=20"];
console.log('differs: ' + seen.filter((s) => !expected.includes(s)).join('; '));
