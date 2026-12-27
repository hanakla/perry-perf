// The conversion of an operand appends to the string on the left, in a loop of its own, so that
// the string can grow in place. The `+` has read the string before the conversion.
const once = Number("1");
let g = "<";
const o: any = { valueOf() { for (let j = 0; j < once; j++) g = g + "x" + "y"; return "V"; } };
for (let i = 0; i < Number("6"); i++) g = g + "." + o + ",";

function captured(rounds: number): string {
  let s = "<";
  const p: any = { valueOf() { for (let j = 0; j < once; j++) s = s + "x" + "y"; return "V"; } };
  for (let i = 0; i < rounds; i++) s = s + "." + p + "-" + p;
  return s;
}
console.log(g + " " + captured(6));
