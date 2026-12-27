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
function* loopOneState(ops: number[]): any { for (const op of ops) { yield op; switch (op) { case 0: const n = 3; ops.push(n); break; default: ops.push(n); } } }
console.log("loopOneState", drain(loopOneState([0])), drain(loopOneState([1])));
