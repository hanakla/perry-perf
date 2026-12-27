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
function* doWhileLoop(ops: number[]): any { let i = 0; do { switch (ops[i++]) { case 0: const n = 3; yield n; break; default: yield n; } } while (i < ops.length); }
console.log("doWhileLoop", drain(doWhileLoop([0, 0, 1])), drain(doWhileLoop([1, 0])));
