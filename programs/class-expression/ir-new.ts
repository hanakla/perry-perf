// Every class here is declared before it is used: its code must hold no dead-zone check.
class Declared { x: number; constructor(x: number) { this.x = x; } }
const Box = class { static step = 1; x: number; constructor(x: number) { this.x = x; } };
function declared(n: number): number { let s = 0; for (let i = 0; i < n; i++) s += new Declared(i).x; return s; }
function box(n: number): number { let s = 0; for (let i = 0; i < n; i++) s += new Box(i).x + Box.step; return s; }
console.log(declared(1000), box(1000));
