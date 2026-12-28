// A property key that is only declared or named like a string, and holds an object (delete-message).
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
function run(): string { return String(delete table[error.message] + Object.keys(table).join()); }
for (const value of [item, 7, undefined, "a"]) {
  store(holder, value); store(child, value); store(plain, value); store(reader, value); error.message = value; error.name = value;
  console.log(run());
}
