// The same for one operand: `s = s + o`, where converting `o` appends to `s`.
let s = "<";
const o: any = { toString: () => ((s = s + "x"), "T") };
for (let i = 0; i < 3; i++) s = s + o;
console.log(s);
