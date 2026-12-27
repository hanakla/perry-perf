import { createECDH } from "node:crypto";
const seen: string[] = [];
const show = (name: string, f: () => any) => {
  let v: any;
  try { v = f(); } catch (e: any) { seen.push(name + "=throws " + (e.code ?? e.name)); return; }
  const k = typeof v;
  seen.push(name + "=" + (k === "object" && v !== null ? "object" + (Array.isArray(v) ? v.length : "") : k === "string" || k === "number" || k === "boolean" ? String(v).slice(0, 40) : k));
};
const ecdh = createECDH("prime256v1"); show("ecdh.generateKeys", () => ecdh.generateKeys().length); show("ecdh.getPublicKey", () => ecdh.getPublicKey().length);
const expected: string[] = ["ecdh.generateKeys=65", "ecdh.getPublicKey=65"];
console.log('differs: ' + seen.filter((s) => !expected.includes(s)).join('; '));
