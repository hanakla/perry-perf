// Every operand is a string on the heap, so an append grows `s` in place. The conversion of the
// operand appends to the `s` that the `+` has read already.
const once = Number("1");
const pieces = ["a first piece of text;", "a second piece of text;"];

function captured(rounds: number): string {
  let s = "a string that is on the heap;";
  const value = ["the text of ", "the operand;"].join("");
  const o: any = {
    valueOf() {
      for (let i = 0; i < once; i++) s = s + pieces[0] + pieces[1];
      return value;
    },
  };
  for (let i = 0; i < rounds; i++) s = s + pieces[i % 2] + o;
  return s;
}

const expected = "a string that is on the heap;" +
  "a first piece of text;the text of the operand;a second piece of text;the text of the operand;".repeat(20);
let wrong = 0;
for (let i = 0; i < 10; i++) if (captured(40) !== expected) wrong++;
console.log("wrong strings", wrong);
