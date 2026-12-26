class Two {
  a: number[] = new Array(100000);
  b: number[] = new Array(100000);
  constructor() {
    for (let i = 0; i < 100000; i++) { this.a[i] = i; this.b[i] = i + 1; }
  }
}
function f(): string {
  const t = new Two();
  return [t.a.length, t.a[0], t.a[1], t.a[t.a.length - 1], t.b.length, t.b[0], t.b[t.b.length - 1]].join(" ");
}
console.log(f());
