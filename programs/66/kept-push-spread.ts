class Two {
  a: number[] = [];
  b: number[] = [];
  constructor() {
    const more = [1, 2, 3];
    for (let i = 0; i < 64; i++) { this.a.push(...more); this.b.push(...more); }
  }
}
function f(): string {
  const t = new Two();
  return [t.a.length, t.a[0], t.a[1], t.a[t.a.length - 1], t.b.length, t.b[0], t.b[t.b.length - 1]].join(" ");
}
console.log(f());
