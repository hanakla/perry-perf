// The same for one operand: `s = s + o`, where converting `o` appends to `s`.
let s = "<";
const o: any = { toString: () => ((s = s + "x"), "T") };
for (let i = 0; i < Number("3"); i++) s = s + o;
console.log(s);
function captured(rounds: number): string {
  let t = "<";
  const p: any = { valueOf: () => ((t = t + "a long text that needs room"), "V") };
  for (let i = 0; i < rounds; i++) t = t + p;
  return t;
}
console.log(captured(12));
