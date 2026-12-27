import { BlockList } from "node:net";
const seen: string[] = [];
const show = (name: string, f: () => any) => {
  let v: any;
  try { v = f(); } catch (e: any) { seen.push(name + "=throws " + (e.code ?? e.name)); return; }
  const k = typeof v;
  seen.push(name + "=" + (k === "object" && v !== null ? "object" + (Array.isArray(v) ? v.length : "") : k === "string" || k === "number" || k === "boolean" ? String(v).slice(0, 40) : k));
};
const bl = new BlockList(); bl.addAddress("1.2.3.4"); show("bl.toJSON", () => bl.toJSON().length);
const expected: string[] = ["bl.toJSON=1"];
console.log('differs: ' + seen.filter((s) => !expected.includes(s)).join('; '));
