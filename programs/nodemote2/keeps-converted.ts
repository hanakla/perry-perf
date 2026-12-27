// The left side converts to a string that a variable holds and that has room for
// more: the append must not write into it. `s` is not known to be a string, so
// the first operand has to be one.
const piece = ["a piece", "on the heap"].join(" ");
function keepsTheConverted(appends: number, rounds: number): string {
  let kept = "";
  for (let i = 0; i < appends; i++) kept = kept + piece + piece;
  const held: any = { valueOf: () => kept };
  let last = "";
  const built: any = {
    valueOf() {
      let t = "";
      for (let i = 0; i < appends; i++) t = t + piece + piece;
      last = t;
      return t;
    },
  };
  const lengths: number[] = [];
  let s: any = "";
  for (let i = 0; i < rounds; i++) {
    s = held;
    s = s + String(piece) + piece;
    lengths.push(kept.length, s.length);
    s = built;
    s = s + String(piece) + piece;
    lengths.push(last.length, s.length);
  }
  return lengths.join(" ");
}
console.log(keepsTheConverted(5, 3));
