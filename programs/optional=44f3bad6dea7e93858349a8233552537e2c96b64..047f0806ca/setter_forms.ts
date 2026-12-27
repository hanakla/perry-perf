const length = (o: any, p: string) => Object.getOwnPropertyDescriptor(o, p)!.set!.length;
const sym = Symbol("m");
const key = "computed" + String(1);
const out: string[] = [];
const show = (label: string, C: any) => out.push(label + length(C.prototype, "d"));

class Computed { x: any; [key](a: any) { return a; } set d(v: any = 1) { this.x = v; } }
show("computed", Computed);
class Sym { x: any; [sym](a: any) { return a; } set d(v: any = 1) { this.x = v; } }
show("symbol", Sym);
class StaticComputed { x: any; static [key](a: any) { return a; } set d(v: any = 1) { this.x = v; } }
show("staticComputed", StaticComputed);
class StaticSet { x: any; set d(v: any = 1) { this.x = v; } static set d(v: any) {} }
show("staticSet", StaticSet);
class Ctor { x: any; constructor(a: any) { this.x = a; } set d(v: any = 1) { this.x = v; } }
new Ctor(1);
show("ctor", Ctor);
class Parent { x: any; set d(v: any = 1) { this.x = v; } }
class Child extends Parent { y = 1; }
new Child();
show("parent", Parent);
class Full {
  x: any;
  constructor(a: any) { this.x = a; }
  m(a: any) { return a; }
  async am(a: any) { return a; }
  *gm(a: any) { yield a; }
  [sym](a: any) { return a; }
  [key](a: any) { return a; }
  static s(a: any) { return a; }
  static [key](a: any) { return a; }
  set plain(v: any) { this.x = v; }
  set d(v: any = 1) { this.x = v; }
  static set plain(v: any) {}
}
class Sub extends Full { constructor(a: any) { super(a); } }
new Full(1); new Sub(1);
show("full", Full);
function make(n: any) { return class { x: any; set d(v: any = 1) { this.x = n; } }; }
show("nested", make(1));
console.log(out.join(" "));
