import { createSecureServer } from "node:http2";
const seen: string[] = [];
const show = (name: string, f: () => any) => {
  let v: any;
  try { v = f(); } catch (e: any) { seen.push(name + "=throws " + (e.code ?? e.name)); return; }
  const k = typeof v;
  seen.push(name + "=" + (k === "object" && v !== null ? "object" + (Array.isArray(v) ? v.length : "") : k === "string" || k === "number" || k === "boolean" ? String(v).slice(0, 40) : k));
};
const h2 = createSecureServer(); show("h2.address", () => h2.address()); show("h2.ref", () => h2.ref() === h2); show("h2.unref", () => h2.unref() === h2); show("h2.eventNames", () => h2.eventNames().length > 0);
const expected: string[] = ["h2.address=object", "h2.ref=true", "h2.unref=true", "h2.eventNames=true"];
console.log('differs: ' + seen.filter((s) => !expected.includes(s)).join('; '));
