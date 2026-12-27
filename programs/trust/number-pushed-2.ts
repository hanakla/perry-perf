const log: string[] = [];
const obj: any = { valueOf() { log.push("v"); return 5; }, toString() { log.push("s"); return "9"; } };
const out: string[] = [];
// A value declared `number` holds an object: pushed, operators 2.
function put(target: (number | object)[]): void { target.push(obj); }
function run(list: any[]): void {
  const a: number[] = [];
  a.push(1);
  put(a);
  try { const r = Math.max(a[1], 1); out.push("max " + String(r) + log.splice(0).join("")); } catch (e) { out.push("max " + (e as Error).name); }
  try { const r = Math.abs(a[1]); out.push("abs " + String(r) + log.splice(0).join("")); } catch (e) { out.push("abs " + (e as Error).name); }
  try { const r = Math.floor(a[1]); out.push("fl " + String(r) + log.splice(0).join("")); } catch (e) { out.push("fl " + (e as Error).name); }
  try { const r = Math.sqrt(a[1]); out.push("sq " + String(r) + log.splice(0).join("")); } catch (e) { out.push("sq " + (e as Error).name); }
  try { const r = list[a[1]]; out.push("ix " + String(r) + log.splice(0).join("")); } catch (e) { out.push("ix " + (e as Error).name); }
  try { const r = "abcdefghijk".charAt(a[1]); out.push("at " + String(r) + log.splice(0).join("")); } catch (e) { out.push("at " + (e as Error).name); }
  try { const r = "abcdefghijk".charCodeAt(a[1]); out.push("code " + String(r) + log.splice(0).join("")); } catch (e) { out.push("code " + (e as Error).name); }
  try { const r = String(a[1]); out.push("S " + String(r) + log.splice(0).join("")); } catch (e) { out.push("S " + (e as Error).name); }
  try { const r = a[1] % 3; out.push("% " + String(r) + log.splice(0).join("")); } catch (e) { out.push("% " + (e as Error).name); }
  try { const r = a[1] ** 2; out.push("** " + String(r) + log.splice(0).join("")); } catch (e) { out.push("** " + (e as Error).name); }
  try { const r = a[1] >> 1; out.push(">> " + String(r) + log.splice(0).join("")); } catch (e) { out.push(">> " + (e as Error).name); }
  try { const r = Number.isInteger(a[1]); out.push("isInt " + String(r) + log.splice(0).join("")); } catch (e) { out.push("isInt " + (e as Error).name); }
  try { const r = typeof a[1]; out.push("ty " + String(r) + log.splice(0).join("")); } catch (e) { out.push("ty " + (e as Error).name); }
}
run([0, 1, 2, 3, 4, "five"]);
console.log(out.join(","));
