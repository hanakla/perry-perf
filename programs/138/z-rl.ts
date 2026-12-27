import { createInterface } from "node:readline";
import { PassThrough } from "node:stream";
const seen: string[] = [];
const show = (name: string, f: () => any) => {
  let v: any;
  try { v = f(); } catch (e: any) { seen.push(name + "=throws " + (e.code ?? e.name)); return; }
  const k = typeof v;
  seen.push(name + "=" + (k === "object" && v !== null ? "object" + (Array.isArray(v) ? v.length : "") : k === "string" || k === "number" || k === "boolean" ? String(v).slice(0, 40) : k));
};
const rl = createInterface({ input: new PassThrough() }); show("rl.getPrompt", () => rl.getPrompt()); show("rl.getCursorPos", () => rl.getCursorPos().rows); show("rl.pause", () => rl.pause() === rl); show("rl.close", () => rl.close());
const expected: string[] = ["rl.getPrompt=> ", "rl.getCursorPos=0", "rl.pause=true", "rl.close=undefined"];
console.log('differs: ' + seen.filter((s) => !expected.includes(s)).join('; '));
