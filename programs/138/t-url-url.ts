import { URL as ImportedURL } from "node:url";
const seen: string[] = [];
const show = (name: string, f: () => any) => {
  let v: any;
  try { v = f(); } catch (e: any) { seen.push(name + "=throws " + (e.code ?? e.name)); return; }
  const k = typeof v;
  seen.push(name + "=" + (k === "object" && v !== null ? "object" + (Array.isArray(v) ? v.length : "") : k === "string" || k === "number" || k === "boolean" ? String(v).slice(0, 40) : k));
};
const u = new ImportedURL("http://a/b?c=d"); show("url.URL toJSON", () => u.toJSON()); show("url.URL toString", () => u.toString());
const expected: string[] = ["url.URL toJSON=http://a/b?c=d", "url.URL toString=http://a/b?c=d"];
console.log('differs: ' + seen.filter((s) => !expected.includes(s)).join('; '));
