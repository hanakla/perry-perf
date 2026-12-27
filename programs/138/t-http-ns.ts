import * as http from "node:http";
const seen: string[] = [];
const show = (name: string, f: () => any) => {
  let v: any;
  try { v = f(); } catch (e: any) { seen.push(name + "=throws " + (e.code ?? e.name)); return; }
  const k = typeof v;
  seen.push(name + "=" + (k === "object" && v !== null ? "object" + (Array.isArray(v) ? v.length : "") : k === "string" || k === "number" || k === "boolean" ? String(v).slice(0, 40) : k));
};
const h3 = http.createServer(); show("http ns closeAllConnections", () => h3.closeAllConnections()); show("http ns address", () => h3.address());
const expected: string[] = ["http ns closeAllConnections=undefined", "http ns address=object"];
console.log('differs: ' + seen.filter((s) => !expected.includes(s)).join('; '));
