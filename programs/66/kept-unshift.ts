class Two {
  a: number[] = [];
  b: number[] = [];
  constructor() {
    for (let i = 0; i < 128; i++) { this.a.unshift(i); this.b.unshift(i + 1); }
  }
}
function f(): string {
  const t = new Two();
  return [t.a.length, t.a[0], t.a[1], t.a[t.a.length - 1], t.b.length, t.b[0], t.b[t.b.length - 1]].join(" ");
}
console.log(f());
