import { AsyncResource } from "node:async_hooks";
const seen: string[] = [];
const show = (name: string, f: () => any) => {
  let v: any;
  try { v = f(); } catch (e: any) { seen.push(name + "=throws " + (e.code ?? e.name)); return; }
  const k = typeof v;
  seen.push(name + "=" + (k === "object" && v !== null ? "object" + (Array.isArray(v) ? v.length : "") : k === "string" || k === "number" || k === "boolean" ? String(v).slice(0, 40) : k));
};
const ar = new AsyncResource("X"); show("ar.asyncId", () => typeof ar.asyncId()); show("ar.triggerAsyncId", () => typeof ar.triggerAsyncId()); show("ar.emitDestroy", () => ar.emitDestroy() === ar);
const expected: string[] = ["ar.asyncId=number", "ar.triggerAsyncId=number", "ar.emitDestroy=true"];
console.log('differs: ' + seen.filter((s) => !expected.includes(s)).join('; '));
