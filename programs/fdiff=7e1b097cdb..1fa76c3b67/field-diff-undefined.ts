// A property key that is only declared or named like a string, and holds an object (other uses).
const item: any = { valueOf: () => 7, toString: () => "o" };
const table: any = { o: "to", 7: "t7", a: "ta", undefined: "tu" };
class Holder { name: string = "a"; label: string = "a"; }
class Child extends Holder { own: number = 1; }
interface Named { name: string; }
function store(target: { name: string | object; label?: string | object }, value: any): void { target.name = value; target.label = value; }
const holder = new Holder(); const child = new Child(); const plain: Named = { name: "a" };
const error: any = { message: "a", name: "a" };
class Reader { name: string = "a"; read(): any { return table[this.name]; } drop(): any { return delete table[this.name]; } }
const reader = new Reader();
const other = new Holder();
const out: string[] = [];
const note = (name: string, f: () => unknown): void => { try { out.push(name + "=" + String(f())); } catch (e) { out.push(name + "=" + (e as Error).name); } };
function run(): void {
  note("eq", () => holder.label === other.label); note("eqSelf", () => holder.label === holder.label); note("less", () => holder.label < "a"); note("length", () => holder.label.length);
  note("arg", () => "xo7a".indexOf(holder.label)); note("upper", () => holder.label.toUpperCase()); note("add", () => holder.label + "x"); note("msgLess", () => error.message < "a"); note("msgArg", () => "xo7a".indexOf(error.message));
}
const value: any = undefined; store(holder, value); store(other, value); error.message = value; run();
const node: string[] = ["eq=true","eqSelf=true","less=false","length=TypeError","arg=-1","upper=TypeError","add=undefinedx","msgLess=false","msgArg=-1"];
const bad = out.filter((x, k) => x !== node[k]);
console.log(bad.length + " " + bad.join(" "));
