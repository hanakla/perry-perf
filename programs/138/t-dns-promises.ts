import { Resolver as PromiseResolver } from "node:dns/promises";
const seen: string[] = [];
const show = (name: string, f: () => any) => {
  let v: any;
  try { v = f(); } catch (e: any) { seen.push(name + "=throws " + (e.code ?? e.name)); return; }
  const k = typeof v;
  seen.push(name + "=" + (k === "object" && v !== null ? "object" + (Array.isArray(v) ? v.length : "") : k === "string" || k === "number" || k === "boolean" ? String(v).slice(0, 40) : k));
};
const pr = new PromiseResolver(); show("dns/promises getServers", () => Array.isArray(pr.getServers())); show("dns/promises cancel", () => pr.cancel());
const expected: string[] = ["dns/promises getServers=true", "dns/promises cancel=undefined"];
console.log('differs: ' + seen.filter((s) => !expected.includes(s)).join('; '));
