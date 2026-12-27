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
function* functionDeclaration(op: number): any { yield 0; switch (op) { case 0: function f() { return 7; } yield f(); break; default: yield f(); } }
for (const op of [0, 1, 2]) console.log("functionDeclaration", op, drain((functionDeclaration)(op)));
