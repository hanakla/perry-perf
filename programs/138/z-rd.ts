import { Readable } from "node:stream";
const seen: string[] = [];
const show = (name: string, f: () => any) => {
  let v: any;
  try { v = f(); } catch (e: any) { seen.push(name + "=throws " + (e.code ?? e.name)); return; }
  const k = typeof v;
  seen.push(name + "=" + (k === "object" && v !== null ? "object" + (Array.isArray(v) ? v.length : "") : k === "string" || k === "number" || k === "boolean" ? String(v).slice(0, 40) : k));
};
const rd = new Readable({ read() {} }); show("rd.read", () => rd.read()); show("rd.isPaused", () => rd.isPaused()); show("rd.eventNames", () => rd.eventNames().length); show("rd.pause", () => rd.pause() === rd); show("rd.destroy", () => rd.destroy() === rd);
const expected: string[] = ["rd.read=object", "rd.isPaused=false", "rd.eventNames=0", "rd.pause=true", "rd.destroy=true"];
console.log('differs: ' + seen.filter((s) => !expected.includes(s)).join('; '));
