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
function* tryInCase(op: number): any {
  switch (op) { case 0: const n = 3; yield n; break; default: try { yield n; } catch (e) { yield failure(e); } yield "end"; }
}
for (const op of [0, 1, 2]) console.log("tryInCase", op, drain((tryInCase)(op)));
