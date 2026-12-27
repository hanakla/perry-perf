import { createServer as createNet } from "node:net";
const seen: string[] = [];
const show = (name: string, f: () => any) => {
  let v: any;
  try { v = f(); } catch (e: any) { seen.push(name + "=throws " + (e.code ?? e.name)); return; }
  const k = typeof v;
  seen.push(name + "=" + (k === "object" && v !== null ? "object" + (Array.isArray(v) ? v.length : "") : k === "string" || k === "number" || k === "boolean" ? String(v).slice(0, 40) : k));
};
const n2 = createNet(); show("net.createServer unref", () => n2.unref() === n2); show("net.createServer address", () => n2.address());
const expected: string[] = ["net.createServer unref=true", "net.createServer address=object"];
console.log('differs: ' + seen.filter((s) => !expected.includes(s)).join('; '));
