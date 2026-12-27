const log: string[] = [];
const obj: any = { valueOf() { log.push("v"); return 5; }, toString() { log.push("s"); return "9"; } };
const out: string[] = [];
// A value declared `number` holds an object: local, operators 1.
function run(list: any[]): void {
  const n: number = obj;
  try { const r = n + 1; out.push("+1 " + String(r) + log.splice(0).join("")); } catch (e) { out.push("+1 " + (e as Error).name); }
  try { const r = 1 + n; out.push("1+ " + String(r) + log.splice(0).join("")); } catch (e) { out.push("1+ " + (e as Error).name); }
  try { const r = n * 2; out.push("* " + String(r) + log.splice(0).join("")); } catch (e) { out.push("* " + (e as Error).name); }
  try { const r = n - 1; out.push("- " + String(r) + log.splice(0).join("")); } catch (e) { out.push("- " + (e as Error).name); }
  try { const r = -n; out.push("neg " + String(r) + log.splice(0).join("")); } catch (e) { out.push("neg " + (e as Error).name); }
  try { const r = n | 0; out.push("or " + String(r) + log.splice(0).join("")); } catch (e) { out.push("or " + (e as Error).name); }
  try { const r = n < 6; out.push("< " + String(r) + log.splice(0).join("")); } catch (e) { out.push("< " + (e as Error).name); }
  try { const r = n === 5; out.push("== " + String(r) + log.splice(0).join("")); } catch (e) { out.push("== " + (e as Error).name); }
  try { const r = n ? "t" : "f"; out.push("? " + String(r) + log.splice(0).join("")); } catch (e) { out.push("? " + (e as Error).name); }
  try { const r = "x" + n; out.push("x+ " + String(r) + log.splice(0).join("")); } catch (e) { out.push("x+ " + (e as Error).name); }
  try { const r = n + "x"; out.push("+x " + String(r) + log.splice(0).join("")); } catch (e) { out.push("+x " + (e as Error).name); }
  try { const r = "a" + n + "b" + n; out.push("ch " + String(r) + log.splice(0).join("")); } catch (e) { out.push("ch " + (e as Error).name); }
  try { const r = `${n}`; out.push("t " + String(r) + log.splice(0).join("")); } catch (e) { out.push("t " + (e as Error).name); }
}
run([0, 1, 2, 3, 4, "five"]);
console.log(out.join(","));
