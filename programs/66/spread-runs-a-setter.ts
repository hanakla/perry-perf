let sets = 0;
const inner: number[] = [];
class Holder {
  other: number[] = [];
  get items(): number[] { return inner; }
  set items(_: number[]) { sets++; }
}
const h = new Holder();
for (let i = 0; i < 50; i++) { h.items.push(...[i, i]); h.other.push(i); }
console.log(sets, inner.length, h.other.length);
