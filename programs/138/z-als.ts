import { AsyncLocalStorage } from "node:async_hooks";
const seen: string[] = [];
const show = (name: string, f: () => any) => {
  let v: any;
  try { v = f(); } catch (e: any) { seen.push(name + "=throws " + (e.code ?? e.name)); return; }
  const k = typeof v;
  seen.push(name + "=" + (k === "object" && v !== null ? "object" + (Array.isArray(v) ? v.length : "") : k === "string" || k === "number" || k === "boolean" ? String(v).slice(0, 40) : k));
};
const als = new AsyncLocalStorage(); show("als.getStore", () => als.getStore()); show("als.disable", () => als.disable());
const expected: string[] = ["als.getStore=undefined", "als.disable=undefined"];
console.log('differs: ' + seen.filter((s) => !expected.includes(s)).join('; '));
