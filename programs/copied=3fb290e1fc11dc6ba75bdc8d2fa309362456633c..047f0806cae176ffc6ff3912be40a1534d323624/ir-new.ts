// Every class here is declared before it is used: the code must be that of main.
class Base { x: number; constructor(x: number) { this.x = x; } }
const Box = class { static step = 1; x: number; constructor(x: number) { this.x = x; } };
function once(n: number): number { class D extends Base { y = 1; } let s = 0; for (let i = 0; i < n; i++) s += new D(i).x; return s; }
function box(n: number): number { let s = 0; for (let i = 0; i < n; i++) s += new Box(i).x + Box.step; return s; }
console.log(once(1000), box(1000));
