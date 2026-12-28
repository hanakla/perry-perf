function sum(bs: number[]): number {
  let s = 0;
  for (let i = 0; i < bs.length; i++) s += bs[i];
  return s;
}
console.log(sum(new Proxy([1, 2, 3], {})));
class Body {
  x: number; y: number;
  constructor(x: number, y: number) { this.x = x; this.y = y; }
}
function first(bs: Body[]): number { return bs[0].x; }
console.log(first(new Proxy([new Body(1, 0), new Body(2, 0)], {})));
function sumBodies(bs: Body[]): number {
  let s = 0;
  for (let i = 0; i < bs.length; i++) { const b = bs[i]; s += b.x * 2 + b.y; }
  return s;
}
const arr = [new Body(1, 2), new Body(3, 4), new Body(5, 6)];
console.log(sumBodies(arr));
console.log(sumBodies(new Proxy(arr, {})));
