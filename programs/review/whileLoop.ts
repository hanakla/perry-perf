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
function* whileLoop(ops: number[]): any { let i = 0; while (i < ops.length) { switch (ops[i++]) { case 0: const n = 3; yield n; break; default: yield n; } } }
console.log("whileLoop", drain(whileLoop([0, 0, 1])), drain(whileLoop([1, 0])));
