const log: string[] = [];
const obj: any = { valueOf() { log.push("v"); return 5; }, toString() { log.push("s"); return "9"; } };
const out: string[] = [];
// A value declared `number` holds an object: pushed, operators 1.
function put(target: (number | object)[]): void { target.push(obj); }
function run(list: any[]): void {
  const a: number[] = [];
  a.push(1);
  put(a);
  try { const r = a[1] + 1; out.push("+1 " + String(r) + log.splice(0).join("")); } catch (e) { out.push("+1 " + (e as Error).name); }
  try { const r = 1 + a[1]; out.push("1+ " + String(r) + log.splice(0).join("")); } catch (e) { out.push("1+ " + (e as Error).name); }
  try { const r = a[1] * 2; out.push("* " + String(r) + log.splice(0).join("")); } catch (e) { out.push("* " + (e as Error).name); }
  try { const r = a[1] - 1; out.push("- " + String(r) + log.splice(0).join("")); } catch (e) { out.push("- " + (e as Error).name); }
  try { const r = -a[1]; out.push("neg " + String(r) + log.splice(0).join("")); } catch (e) { out.push("neg " + (e as Error).name); }
  try { const r = a[1] | 0; out.push("or " + String(r) + log.splice(0).join("")); } catch (e) { out.push("or " + (e as Error).name); }
  try { const r = a[1] < 6; out.push("< " + String(r) + log.splice(0).join("")); } catch (e) { out.push("< " + (e as Error).name); }
  try { const r = a[1] === 5; out.push("== " + String(r) + log.splice(0).join("")); } catch (e) { out.push("== " + (e as Error).name); }
  try { const r = a[1] ? "t" : "f"; out.push("? " + String(r) + log.splice(0).join("")); } catch (e) { out.push("? " + (e as Error).name); }
  try { const r = "x" + a[1]; out.push("x+ " + String(r) + log.splice(0).join("")); } catch (e) { out.push("x+ " + (e as Error).name); }
  try { const r = a[1] + "x"; out.push("+x " + String(r) + log.splice(0).join("")); } catch (e) { out.push("+x " + (e as Error).name); }
  try { const r = "a" + a[1] + "b" + a[1]; out.push("ch " + String(r) + log.splice(0).join("")); } catch (e) { out.push("ch " + (e as Error).name); }
  try { const r = `${a[1]}`; out.push("t " + String(r) + log.splice(0).join("")); } catch (e) { out.push("t " + (e as Error).name); }
}
run([0, 1, 2, 3, 4, "five"]);
console.log(out.join(","));
