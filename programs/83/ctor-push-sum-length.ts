class B {
  keys: number[] = [];
  constructor() { for (let i = 0; i < 1664; i++) this.keys.push((i * 2654435761) % 1000003); }
  sum(): number { let s = 0; for (let i = 0; i < this.keys.length; i++) s += this.keys[i]; return s; }
}
const b = new B();
console.log(b.keys.length, b.sum());
