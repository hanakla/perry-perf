function grown(tail: string) {
  const o = { s: "g".repeat(300) };
  for (let i = 0; i < 9; i++) o.s += "-" + i;
  o.s += tail;
  return o;
}
const locked = Object.freeze(grown("locked"));
try { (locked as any).s += "x"; } catch (e: any) { console.log(e.name, locked.s.slice(-6)); }
const log: string[] = [];
const watched: any = new Proxy(grown("p"), {
  get(t: any, k) { log.push("get " + String(k)); return t[k]; },
  set(t: any, k, v) { log.push("set " + String(k)); t[k] = v; return true; },
});
watched.s += "q"; watched.s += "r";
let inner = grown("a").s;
const accessor = { get s() { log.push("read"); return inner; }, set s(v) { log.push("write"); inner = v; } };
accessor.s += "b"; accessor.s += "c";
console.log(log.join(), watched.s.slice(-3), inner.slice(-3));
