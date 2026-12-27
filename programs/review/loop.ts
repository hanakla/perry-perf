const failure = (e: any): string => e.name + ": " + e.message;
function drain(g: Generator<any, any, any>): string {
  const out: string[] = [];
  try {
    for (let r = g.next(); ; r = g.next("sent")) {
      out.push(String(r.value));
      if (r.done) return out.join(",");
    }
  } catch (e) {
    return [...out, failure(e), "then " + JSON.stringify(g.next())].join(",");
  }
}
function* loop(ops: number[]): any { for (const op of ops) { switch (op) { case 0: const n = 3; yield n; break; default: yield n; } } }
console.log("loop", drain(loop([0, 0, 1])), drain(loop([1, 0])));
