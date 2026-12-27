import { Resolver } from "node:dns";
const seen: string[] = [];
const show = (name: string, f: () => any) => {
  let v: any;
  try { v = f(); } catch (e: any) { seen.push(name + "=throws " + (e.code ?? e.name)); return; }
  const k = typeof v;
  seen.push(name + "=" + (k === "object" && v !== null ? "object" + (Array.isArray(v) ? v.length : "") : k === "string" || k === "number" || k === "boolean" ? String(v).slice(0, 40) : k));
};
const r = new Resolver(); show("dns.Resolver getServers", () => Array.isArray(r.getServers())); show("dns.Resolver cancel", () => r.cancel()); show("dns.Resolver toString", () => r.toString());
const expected: string[] = ["dns.Resolver getServers=true", "dns.Resolver cancel=undefined", "dns.Resolver toString=[object Object]"];
console.log('differs: ' + seen.filter((s) => !expected.includes(s)).join('; '));
