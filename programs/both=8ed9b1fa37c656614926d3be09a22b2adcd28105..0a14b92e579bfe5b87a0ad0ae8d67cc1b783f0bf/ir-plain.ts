// Every class is declared before it is used: the code must be that of main.
class Base { static made = 0; x: number; constructor(x: number) { this.x = x; Base.made += 1; } static two() { return 2; } }
class Sub extends Base { y = 1; get z() { return this.x + this.y; } }
const Box = class { static step = 1; x: number; constructor(x: number) { this.x = x; } };
function once(n: number): number { class D extends Base { y = 1; } let s = 0; for (let i = 0; i < n; i++) s += new D(i).x + new Sub(i).z + Base.two(); return s; }
function box(n: number): number { let s = 0; for (let i = 0; i < n; i++) s += new Box(i).x + Box.step; return s; }
const later = async () => new Sub(await 3).z;
console.log(once(1000), box(1000), Base.made); later().then((v) => console.log(v));
