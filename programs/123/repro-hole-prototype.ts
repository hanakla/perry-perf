class Body { x: number; constructor(x: number) { this.x = x; } }
function at(bs: Body[], i: number): Body { return bs[i]; }
function sumX(bs: Body[]): number {
  let s = 0;
  for (let i = 0; i < bs.length; i++) { const b = bs[i]; s += b === undefined ? -1 : b.x; }
  return s;
}
function countUndef(bs: Body[]): number {
  let c = 0;
  for (let i = 0; i < bs.length; i++) if (bs[i] === undefined) c++;
  return c;
}
const bs = [new Body(1), new Body(2), new Body(3), new Body(4)];
delete bs[2];
console.log(sumX(bs), countUndef(bs));
// The value of the hole comes from an object in the prototype chain.
const proto: any = Object.create(Array.prototype);
proto[2] = new Body(100);
Object.setPrototypeOf(bs, proto);
console.log(at(bs, 2).x, sumX(bs), countUndef(bs));
