const log: string[] = [];
const obj: any = { valueOf() { log.push("v"); return 5; }, toString() { log.push("s"); return "9"; } };
const out: string[] = [];
// A value declared `number` holds an object: field, operators 2.
class P { n: number = 1; }
function run(list: any[]): void {
  const p = new P();
  (p as any).n = obj;
  try { const r = Math.max(p.n, 1); out.push("max " + String(r) + log.splice(0).join("")); } catch (e) { out.push("max " + (e as Error).name); }
  try { const r = Math.abs(p.n); out.push("abs " + String(r) + log.splice(0).join("")); } catch (e) { out.push("abs " + (e as Error).name); }
  try { const r = Math.floor(p.n); out.push("fl " + String(r) + log.splice(0).join("")); } catch (e) { out.push("fl " + (e as Error).name); }
  try { const r = Math.sqrt(p.n); out.push("sq " + String(r) + log.splice(0).join("")); } catch (e) { out.push("sq " + (e as Error).name); }
  try { const r = list[p.n]; out.push("ix " + String(r) + log.splice(0).join("")); } catch (e) { out.push("ix " + (e as Error).name); }
  try { const r = "abcdefghijk".charAt(p.n); out.push("at " + String(r) + log.splice(0).join("")); } catch (e) { out.push("at " + (e as Error).name); }
  try { const r = "abcdefghijk".charCodeAt(p.n); out.push("code " + String(r) + log.splice(0).join("")); } catch (e) { out.push("code " + (e as Error).name); }
  try { const r = String(p.n); out.push("S " + String(r) + log.splice(0).join("")); } catch (e) { out.push("S " + (e as Error).name); }
  try { const r = p.n % 3; out.push("% " + String(r) + log.splice(0).join("")); } catch (e) { out.push("% " + (e as Error).name); }
  try { const r = p.n ** 2; out.push("** " + String(r) + log.splice(0).join("")); } catch (e) { out.push("** " + (e as Error).name); }
  try { const r = p.n >> 1; out.push(">> " + String(r) + log.splice(0).join("")); } catch (e) { out.push(">> " + (e as Error).name); }
  try { const r = Number.isInteger(p.n); out.push("isInt " + String(r) + log.splice(0).join("")); } catch (e) { out.push("isInt " + (e as Error).name); }
  try { const r = typeof p.n; out.push("ty " + String(r) + log.splice(0).join("")); } catch (e) { out.push("ty " + (e as Error).name); }
}
run([0, 1, 2, 3, 4, "five"]);
console.log(out.join(","));
