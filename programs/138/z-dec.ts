import { StringDecoder } from "node:string_decoder";
const seen: string[] = [];
const show = (name: string, f: () => any) => {
  let v: any;
  try { v = f(); } catch (e: any) { seen.push(name + "=throws " + (e.code ?? e.name)); return; }
  const k = typeof v;
  seen.push(name + "=" + (k === "object" && v !== null ? "object" + (Array.isArray(v) ? v.length : "") : k === "string" || k === "number" || k === "boolean" ? String(v).slice(0, 40) : k));
};
const dec = new StringDecoder("utf8"); show("dec.end", () => dec.end());
const expected: string[] = ["dec.end="];
console.log('differs: ' + seen.filter((s) => !expected.includes(s)).join('; '));
