import { Console } from "node:console";
import { Writable } from "node:stream";
const seen: string[] = [];
const show = (name: string, f: () => any) => {
  let v: any;
  try { v = f(); } catch (e: any) { seen.push(name + "=throws " + (e.code ?? e.name)); return; }
  const k = typeof v;
  seen.push(name + "=" + (k === "object" && v !== null ? "object" + (Array.isArray(v) ? v.length : "") : k === "string" || k === "number" || k === "boolean" ? String(v).slice(0, 40) : k));
};
const co = new Console(new Writable({ write(_c, _e, cb) { cb(); } })); show("Console log", () => co.log()); show("Console groupEnd", () => co.groupEnd()); show("Console count", () => co.count()); show("Console toString", () => co.toString());
const expected: string[] = ["Console log=undefined", "Console groupEnd=undefined", "Console count=undefined", "Console toString=[object console]"];
console.log('differs: ' + seen.filter((s) => !expected.includes(s)).join('; '));
