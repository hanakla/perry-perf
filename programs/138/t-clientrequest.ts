import { ClientRequest } from "node:http";
const seen: string[] = [];
const show = (name: string, f: () => any) => {
  let v: any;
  try { v = f(); } catch (e: any) { seen.push(name + "=throws " + (e.code ?? e.name)); return; }
  const k = typeof v;
  seen.push(name + "=" + (k === "object" && v !== null ? "object" + (Array.isArray(v) ? v.length : "") : k === "string" || k === "number" || k === "boolean" ? String(v).slice(0, 40) : k));
};
const q2 = new ClientRequest({ host: "127.0.0.1", port: 9 } as any); q2.on("error", () => {}); show("ClientRequest getHeaders", () => Object.keys(q2.getHeaders()).join()); show("ClientRequest abort", () => q2.abort());
const expected: string[] = ["ClientRequest getHeaders=host", "ClientRequest abort=undefined"];
console.log('differs: ' + seen.filter((s) => !expected.includes(s)).join('; '));
