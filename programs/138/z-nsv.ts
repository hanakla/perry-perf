import { Server as NetServer } from "node:net";
const seen: string[] = [];
const show = (name: string, f: () => any) => {
  let v: any;
  try { v = f(); } catch (e: any) { seen.push(name + "=throws " + (e.code ?? e.name)); return; }
  const k = typeof v;
  seen.push(name + "=" + (k === "object" && v !== null ? "object" + (Array.isArray(v) ? v.length : "") : k === "string" || k === "number" || k === "boolean" ? String(v).slice(0, 40) : k));
};
const nsv = new NetServer(); show("nsv.address", () => nsv.address()); show("nsv.unref", () => nsv.unref() === nsv); show("nsv.getMax", () => nsv.getMaxListeners());
const expected: string[] = ["nsv.address=object", "nsv.unref=true", "nsv.getMax=10"];
console.log('differs: ' + seen.filter((s) => !expected.includes(s)).join('; '));
