const once = Number("1");
const heapText = ["a left side", "on the heap"].join(" ");
// Every operand is a string on the heap, so the append in the conversion grows
// the string that the `+` has read already in place.
function growsInPlace(rounds: number): string {
  let s = "a string";
  const text = heapText + ";";
  const o: any = {
    valueOf() {
      for (let i = 0; i < once; i++) s = s + text + text;
      return text;
    },
  };
  for (let i = 0; i < rounds; i++) s = s + text + o;
  return s;
}
const inPlace = growsInPlace(20);
console.log(inPlace === "a string" + (heapText + ";").repeat(40), inPlace.length);
