// What a copy of a class instance, of an object with absent keys and of one with many keys is afterwards.
const seen = (label: string, o: any): void => {
  const loop: string[] = []; for (const k in o) loop.push(k);
  console.log(label, loop.join(), "|", Object.keys(o).join(), "|", JSON.stringify(o), "|", Object.entries(o).length, Object.getPrototypeOf(o) === Object.prototype);
};
class Point { x: number; y: number; z?: number; #hidden = 1; constructor(i: number) { this.x = i; this.y = 1; if (i % 2) this.z = 2; } get sum(): number { return this.x + this.#hidden; } }
const late = (i: number): any => { const o: any = { a: i, b: 1 }; o.c = 2; o.d = 3; o.e = 4; o.f = 5; o.g = 6; o.h = 7; o.i = 8; return o; };
for (let i = 0; i < 4; i++) {
  for (const [name, source] of [["point", new Point(i)], ["late", late(i)]] as [string, any][]) {
    const copy: any = { ...source };
    seen(name, copy);
    delete copy.y; delete copy.c; seen(name + " deleted", copy);
    copy.y = 5; copy[3] = "index"; copy.added = i; seen(name + " added", copy);
    Object.defineProperty(copy, "x", { enumerable: false, value: 9, configurable: true }); seen(name + " hidden", copy);
    seen(name + " again", { ...copy, tail: 1 });
    seen(name + " source", source);
    console.log(name, "sum" in copy, Object.isFrozen({ ...Object.freeze(source) }));
  }
}
let g: any = { a: 1, b: 2 }; const tail: any = { ...g, extra: true }; const plain: any = { ...g }; plain.extra = 7; seen("tail room", tail); seen("tail room plain", plain);
let st: any = { a: 1 }; for (let i = 0; i < 300; i++) st = { ...st, step: i, inner: { ...st.inner, a: i } }; seen("self", st);
