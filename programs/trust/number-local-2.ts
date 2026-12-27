const log: string[] = [];
const obj: any = { valueOf() { log.push("v"); return 5; }, toString() { log.push("s"); return "9"; } };
const out: string[] = [];
// A value declared `number` holds an object: local, operators 2.
function run(list: any[]): void {
  const n: number = obj;
  try { const r = Math.max(n, 1); out.push("max " + String(r) + log.splice(0).join("")); } catch (e) { out.push("max " + (e as Error).name); }
  try { const r = Math.abs(n); out.push("abs " + String(r) + log.splice(0).join("")); } catch (e) { out.push("abs " + (e as Error).name); }
  try { const r = Math.floor(n); out.push("fl " + String(r) + log.splice(0).join("")); } catch (e) { out.push("fl " + (e as Error).name); }
  try { const r = Math.sqrt(n); out.push("sq " + String(r) + log.splice(0).join("")); } catch (e) { out.push("sq " + (e as Error).name); }
  try { const r = list[n]; out.push("ix " + String(r) + log.splice(0).join("")); } catch (e) { out.push("ix " + (e as Error).name); }
  try { const r = "abcdefghijk".charAt(n); out.push("at " + String(r) + log.splice(0).join("")); } catch (e) { out.push("at " + (e as Error).name); }
  try { const r = "abcdefghijk".charCodeAt(n); out.push("code " + String(r) + log.splice(0).join("")); } catch (e) { out.push("code " + (e as Error).name); }
  try { const r = String(n); out.push("S " + String(r) + log.splice(0).join("")); } catch (e) { out.push("S " + (e as Error).name); }
  try { const r = n % 3; out.push("% " + String(r) + log.splice(0).join("")); } catch (e) { out.push("% " + (e as Error).name); }
  try { const r = n ** 2; out.push("** " + String(r) + log.splice(0).join("")); } catch (e) { out.push("** " + (e as Error).name); }
  try { const r = n >> 1; out.push(">> " + String(r) + log.splice(0).join("")); } catch (e) { out.push(">> " + (e as Error).name); }
  try { const r = Number.isInteger(n); out.push("isInt " + String(r) + log.splice(0).join("")); } catch (e) { out.push("isInt " + (e as Error).name); }
  try { const r = typeof n; out.push("ty " + String(r) + log.splice(0).join("")); } catch (e) { out.push("ty " + (e as Error).name); }
}
run([0, 1, 2, 3, 4, "five"]);
console.log(out.join(","));
