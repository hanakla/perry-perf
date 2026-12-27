const once = Number("1");
// The left side is an object that converts to a string on the heap, and the
// conversion of the operand writes `s`.
const heapText = ["a left side", "on the heap"].join(" ");
const heapLeft: any = { valueOf: () => heapText };
function leftOnHeap(rounds: number): string {
  let s: any = heapLeft;
  let out = "";
  const last: any = {
    valueOf() {
      for (let i = 0; i < once; i++) s = s + "x" + "y";
      return 1;
    },
  };
  for (let i = 0; i < rounds; i++) {
    s = heapLeft;
    s = s + "-" + last;
    out += s + "|";
  }
  return out;
}
console.log(leftOnHeap(3));
