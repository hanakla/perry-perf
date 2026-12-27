const sink: unknown[] = new Array(1024);
function churn(n: number): void { for (let i = 0; i < n; i++) sink[i & 1023] = { a: i }; }
function fillLocal(): number {
  const a: any[] = new Array(1024);
  for (let r = 0; r < 200; r++) { for (let i = 0; i < a.length; i++) a[i] = { v: i + r }; }
  let s = 0;
  for (let i = 0; i < a.length; i++) s += a[i].v;
  return s;
}
function fillParam(a: any[]): number {
  for (let r = 0; r < 200; r++) { for (let i = 0; i < a.length; i++) a[i] = [i, r]; }
  let s = 0;
  for (let i = 0; i < a.length; i++) s += a[i][0] + a[i][1];
  return s;
}
churn(300000);
let t = 0;
for (let i = 0; i < sink.length; i++) t += (sink[i] as { a: number }).a;
console.log(t, fillLocal(), fillParam(new Array(1024)));
const top: unknown[] = new Array(1024);
for (let r = 0; r < 200; r++) { for (let i = 0; i < top.length; i++) top[i] = { v: i }; }
let u = 0;
for (let i = 0; i < top.length; i++) u += (top[i] as { v: number }).v;
console.log(u);
