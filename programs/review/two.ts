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
function* constNumber(op: number): any { yield 0; switch (op) { case 0: const n = 3; yield n; break; default: yield n; } }
const first = constNumber(0), second = constNumber(1);
first.next(); second.next();
console.log("two", first.next().value, drain(second), first.next().done);
