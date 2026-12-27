// A BigInt, a Boolean or a short string is made text while a fresh heap string waits behind it.
const count = Number("400");
const bigs: bigint[] = [], flags: any[] = [], shorts: string[] = [], texts: string[] = [];
for (let i = 0; i < count; i++) {
  bigs.push(10n ** 60n + BigInt(i)); flags.push(i % 2 === 0); shorts.push("k" + (i % 10)); texts.push("a text on the heap number " + i);
}
function append(rounds: number): string {
  let s = "";
  for (let i = 0; i < rounds; i++) s = s + bigs[i] + texts[i].slice(2) + flags[i] + texts[i].slice(3) + shorts[i] + texts[i].slice(4);
  return s;
}
function chain(i: number): string { return "<" + bigs[i] + texts[i].slice(2) + flags[i] + texts[i].slice(3) + shorts[i] + texts[i].slice(4) + ">"; }
function expected(i: number): string {
  return [String(bigs[i]), texts[i].slice(2), String(flags[i]), texts[i].slice(3), shorts[i], texts[i].slice(4)].join("");
}
let wrong = 0;
const whole = Array.from({ length: count }, (_, i) => expected(i)).join("");
for (let round = 0; round < 40; round++) {
  if (append(count) !== whole) wrong++;
  for (let i = 0; i < count; i++) if (chain(i) !== "<" + expected(i) + ">") wrong++;
}
console.log("wrong strings", wrong);
