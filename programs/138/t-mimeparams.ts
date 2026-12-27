import { MIMEParams } from "node:util";
const seen: string[] = [];
const show = (name: string, f: () => any) => {
  let v: any;
  try { v = f(); } catch (e: any) { seen.push(name + "=throws " + (e.code ?? e.name)); return; }
  const k = typeof v;
  seen.push(name + "=" + (k === "object" && v !== null ? "object" + (Array.isArray(v) ? v.length : "") : k === "string" || k === "number" || k === "boolean" ? String(v).slice(0, 40) : k));
};
const mp = new MIMEParams(); show("MIMEParams toString", () => mp.toString()); show("MIMEParams keys", () => [...mp.keys()].length);
const expected: string[] = ["MIMEParams toString=", "MIMEParams keys=0"];
console.log('differs: ' + seen.filter((s) => !expected.includes(s)).join('; '));
