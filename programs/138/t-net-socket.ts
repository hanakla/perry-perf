import { Socket } from "node:net";
const seen: string[] = [];
const show = (name: string, f: () => any) => {
  let v: any;
  try { v = f(); } catch (e: any) { seen.push(name + "=throws " + (e.code ?? e.name)); return; }
  const k = typeof v;
  seen.push(name + "=" + (k === "object" && v !== null ? "object" + (Array.isArray(v) ? v.length : "") : k === "string" || k === "number" || k === "boolean" ? String(v).slice(0, 40) : k));
};
const s = new Socket(); show("net.Socket address", () => s.address()); show("net.Socket unref", () => s.unref() === s); show("net.Socket resume", () => s.resume() === s); show("net.Socket eventNames", () => Array.isArray(s.eventNames())); show("net.Socket destroySoon", () => (s as any).destroySoon());
const expected: string[] = ["net.Socket address=object", "net.Socket unref=true", "net.Socket resume=true", "net.Socket eventNames=true", "net.Socket destroySoon=undefined"];
console.log('differs: ' + seen.filter((s) => !expected.includes(s)).join('; '));
