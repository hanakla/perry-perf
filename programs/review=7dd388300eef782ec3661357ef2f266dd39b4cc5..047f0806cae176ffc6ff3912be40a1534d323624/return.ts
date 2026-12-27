const failure = (e: any): string => e.name + ": " + e.message;
function* finallyReads(op: number): any {
  switch (op) { case 0: const n = 3; yield n; break; default: try { yield 1; } finally { yield n; } }
}
const returned = finallyReads(1); returned.next();
try { console.log("return", returned.return("r")); } catch (e) { console.log("return", failure(e)); }
