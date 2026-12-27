import { TextEncoder as Enc, TextDecoder as Dec } from "node:util";
const seen: string[] = [];
const show = (name: string, f: () => any) => {
  let v: any;
  try { v = f(); } catch (e: any) { seen.push(name + "=throws " + (e.code ?? e.name)); return; }
  const k = typeof v;
  seen.push(name + "=" + (k === "object" && v !== null ? "object" + (Array.isArray(v) ? v.length : "") : k === "string" || k === "number" || k === "boolean" ? String(v).slice(0, 40) : k));
};
const en = new Enc(); show("TextEncoder encode", () => en.encode().length); const de = new Dec(); show("TextDecoder decode", () => de.decode());
const expected: string[] = ["TextEncoder encode=0", "TextDecoder decode="];
console.log('differs: ' + seen.filter((s) => !expected.includes(s)).join('; '));
