const log: string[] = [];
const obj: any = {
  valueOf() { log.push("v"); return 5; },
  toString() { log.push("s"); return "9"; },
};
const out: string[] = [];
const show = (label: string, ...values: unknown[]): void => {
  out.push(label + " " + values.map(String).join(" ") + " " + log.join(""));
  log.length = 0;
};

// 1. A field declared `number`, written through `any`.
class P { n: number = 1; }
function field(): void {
  const p = new P();
  (p as any).n = obj;
  show("field", p.n + 1, p.n * 2, "x" + p.n, p.n < 3);
}
field();

// 2. An element of a number[] made from a literal, written through `any`.
function element(): void {
  const a: number[] = [1, 2];
  (a as any)[1] = obj;
  show("element", a[1] + 1, a[1] * 2);
}
element();

// 3. The same without `any`: a number[] passed where (number | object)[] is asked.
function put(list: (number | object)[]): void { list[1] = obj; }
function covariant(): void {
  const a: number[] = [1, 2];
  put(a);
  show("covariant", a[1] + 1, a[1] * 2);
}
covariant();
console.log(out.join(" | "));
