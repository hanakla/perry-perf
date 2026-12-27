// The superclass is declared before every function runs: the code must hold no dead-zone check.
class Base { x: number; constructor(x: number) { this.x = x; } }
function once(n: number): number { class D extends Base { y = 1; } let s = 0; for (let i = 0; i < n; i++) s += new D(i).x; return s; }
function each(i: number): number { class D extends Base { y = 1; } return new D(i).x; }
function made() { return class extends Base { y = 1; }; }
console.log(once(1000), each(1) + each(2), new (made())(3).x);
