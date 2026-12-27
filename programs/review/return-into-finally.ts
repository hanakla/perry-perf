const failure = (e: any): string => e.name + ": " + e.message;
function* finallyDeclares(op: number): any {
  try { yield 1; } finally { switch (op) { case 0: const n = 3; yield n; break; default: yield n; } }
}
for (const op of [0, 1]) {
  const closing = finallyDeclares(op); closing.next();
  try { console.log("return into finally", op, closing.return("r").value, closing.next().value); } catch (e) { console.log("return into finally", op, failure(e)); }
}
