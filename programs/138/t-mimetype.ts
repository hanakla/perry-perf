import { MIMEType } from "node:util";
const seen: string[] = [];
const show = (name: string, f: () => any) => {
  let v: any;
  try { v = f(); } catch (e: any) { seen.push(name + "=throws " + (e.code ?? e.name)); return; }
  const k = typeof v;
  seen.push(name + "=" + (k === "object" && v !== null ? "object" + (Array.isArray(v) ? v.length : "") : k === "string" || k === "number" || k === "boolean" ? String(v).slice(0, 40) : k));
};
const m = new MIMEType("text/plain; a=b"); show("MIMEType toString", () => m.toString()); show("MIMEType toJSON", () => (m as any).toJSON());
const expected: string[] = ["MIMEType toString=text/plain;a=b", "MIMEType toJSON=text/plain;a=b"];
console.log('differs: ' + seen.filter((s) => !expected.includes(s)).join('; '));
