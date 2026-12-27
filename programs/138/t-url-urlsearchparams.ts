import { URLSearchParams as ImportedParams } from "node:url";
const seen: string[] = [];
const show = (name: string, f: () => any) => {
  let v: any;
  try { v = f(); } catch (e: any) { seen.push(name + "=throws " + (e.code ?? e.name)); return; }
  const k = typeof v;
  seen.push(name + "=" + (k === "object" && v !== null ? "object" + (Array.isArray(v) ? v.length : "") : k === "string" || k === "number" || k === "boolean" ? String(v).slice(0, 40) : k));
};
const up = new ImportedParams("b=1&a=2"); show("url.URLSearchParams sort", () => up.sort()); show("url.URLSearchParams toString", () => up.toString()); show("url.URLSearchParams keys", () => [...up.keys()].join());
const expected: string[] = ["url.URLSearchParams sort=undefined", "url.URLSearchParams toString=a=2&b=1", "url.URLSearchParams keys=a,b"];
console.log('differs: ' + seen.filter((s) => !expected.includes(s)).join('; '));
