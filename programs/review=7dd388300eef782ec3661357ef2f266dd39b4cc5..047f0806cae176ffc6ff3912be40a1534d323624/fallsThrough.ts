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
function* fallsThrough(op: number): any { yield 0; switch (op) { case 0: const n = 3; yield n; case 1: yield 1; default: yield n * 2; } }
for (const op of [0, 1, 2]) console.log("fallsThrough", op, drain((fallsThrough)(op)));
