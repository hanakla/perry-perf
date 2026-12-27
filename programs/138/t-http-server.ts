import { Server } from "node:net";
import { Server as HttpServer } from "node:http";
import * as http from "node:http";
const seen: string[] = [];
const show = (name: string, f: () => any) => {
  let v: any;
  try { v = f(); } catch (e: any) { seen.push(name + "=throws " + (e.code ?? e.name)); return; }
  const k = typeof v;
  seen.push(name + "=" + (k === "object" && v !== null ? "object" + (Array.isArray(v) ? v.length : "") : k === "string" || k === "number" || k === "boolean" ? String(v).slice(0, 40) : k));
};
const h = new HttpServer(); show("http.Server address", () => h.address()); show("http.Server unref", () => h.unref() === h); show("http.Server eventNames", () => h.eventNames().length > 0); show("http.Server getMaxListeners", () => h.getMaxListeners()); show("http.Server closeIdleConnections", () => h.closeIdleConnections());
const expected: string[] = ["http.Server address=object", "http.Server unref=true", "http.Server eventNames=true", "http.Server getMaxListeners=10", "http.Server closeIdleConnections=undefined"];
console.log('differs: ' + seen.filter((s) => !expected.includes(s)).join('; '));
