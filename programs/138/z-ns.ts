import { Socket } from "node:net";
const seen: string[] = [];
const show = (name: string, f: () => any) => {
  let v: any;
  try { v = f(); } catch (e: any) { seen.push(name + "=throws " + (e.code ?? e.name)); return; }
  const k = typeof v;
  seen.push(name + "=" + (k === "object" && v !== null ? "object" + (Array.isArray(v) ? v.length : "") : k === "string" || k === "number" || k === "boolean" ? String(v).slice(0, 40) : k));
};
const ns = new Socket(); show("ns.address", () => ns.address()); show("ns.ref", () => ns.ref() === ns); show("ns.pause", () => ns.pause() === ns); show("ns.destroy", () => ns.destroy() === ns);
const expected: string[] = ["ns.address=object", "ns.ref=true", "ns.pause=true", "ns.destroy=true"];
console.log('differs: ' + seen.filter((s) => !expected.includes(s)).join('; '));
