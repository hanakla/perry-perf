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
function* caught(op: number): any {
  try { switch (op) { case 0: const n = 3; yield n; break; default: yield n; } } catch (e) { yield failure(e); } finally { yield "finally"; }
  yield "end";
}
for (const op of [0, 1, 2]) console.log("caught", op, drain((caught)(op)));
