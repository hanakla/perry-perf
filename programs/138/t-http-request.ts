import * as http from "node:http";
const seen: string[] = [];
const show = (name: string, f: () => any) => {
  let v: any;
  try { v = f(); } catch (e: any) { seen.push(name + "=throws " + (e.code ?? e.name)); return; }
  const k = typeof v;
  seen.push(name + "=" + (k === "object" && v !== null ? "object" + (Array.isArray(v) ? v.length : "") : k === "string" || k === "number" || k === "boolean" ? String(v).slice(0, 40) : k));
};
const q = http.request({ host: "127.0.0.1", port: 9 }); q.on("error", () => {}); show("http.request getHeaderNames", () => q.getHeaderNames().join()); show("http.request getMaxListeners", () => q.getMaxListeners()); show("http.request flushHeaders", () => q.flushHeaders()); show("http.request destroy", () => q.destroy() === q);
const expected: string[] = ["http.request getHeaderNames=host", "http.request getMaxListeners=10", "http.request flushHeaders=undefined", "http.request destroy=true"];
console.log('differs: ' + seen.filter((s) => !expected.includes(s)).join('; '));
