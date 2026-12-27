const t = (f: () => any): string => { try { return String(f()); } catch (e) { return (e as Error).name; } };
const early = t(() => make());
class Base { x = 5; }
function make(): number { class Derived extends Base {} return new Derived().x; }
console.log(early + " " + t(() => make()));
