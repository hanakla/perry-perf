import { Resolver } from "node:dns";
const seen: string[] = [];
const show = (name: string, f: () => any) => {
  let v: any;
  try { v = f(); } catch (e: any) { seen.push(name + "=throws " + (e.code ?? e.name)); return; }
  const k = typeof v;
  seen.push(name + "=" + (k === "object" && v !== null ? "object" + (Array.isArray(v) ? v.length : "") : k === "string" || k === "number" || k === "boolean" ? String(v).slice(0, 40) : k));
};
const res = new Resolver(); show("dns.getServers", () => Array.isArray(res.getServers())); show("dns.cancel", () => res.cancel());
const expected: string[] = ["dns.getServers=true", "dns.cancel=undefined"];
console.log('differs: ' + seen.filter((s) => !expected.includes(s)).join('; '));
