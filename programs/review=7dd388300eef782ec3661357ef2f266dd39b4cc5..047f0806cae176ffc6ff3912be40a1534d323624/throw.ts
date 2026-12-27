const failure = (e: any): string => e.name + ": " + e.message;
function* tryInCase(op: number): any {
  switch (op) { case 0: const n = 3; yield n; break; default: try { yield n; } catch (e) { yield failure(e); } yield "end"; }
}
const thrown = tryInCase(0); thrown.next();
try { thrown.throw(new Error("sent")); } catch (e) { console.log("throw", failure(e)); }
