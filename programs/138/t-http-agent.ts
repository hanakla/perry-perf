import { Agent } from "node:http";
import * as http from "node:http";
const seen: string[] = [];
const show = (name: string, f: () => any) => {
  let v: any;
  try { v = f(); } catch (e: any) { seen.push(name + "=throws " + (e.code ?? e.name)); return; }
  const k = typeof v;
  seen.push(name + "=" + (k === "object" && v !== null ? "object" + (Array.isArray(v) ? v.length : "") : k === "string" || k === "number" || k === "boolean" ? String(v).slice(0, 40) : k));
};
const a = new Agent(); show("http.Agent getName", () => a.getName()); show("http.Agent eventNames", () => Array.isArray(a.eventNames())); show("http.Agent getMaxListeners", () => a.getMaxListeners());
const expected: string[] = ["http.Agent getName=localhost::", "http.Agent eventNames=true", "http.Agent getMaxListeners=10"];
console.log('differs: ' + seen.filter((s) => !expected.includes(s)).join('; '));
