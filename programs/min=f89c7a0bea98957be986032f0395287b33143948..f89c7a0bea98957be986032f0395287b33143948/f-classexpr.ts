const t = (f: () => any): string => { try { return String(f()); } catch (e) { return (e as Error).name; } };
const early = t(() => make());
const Box = class { x = 5; };
function make(): number { return new Box().x; }
console.log(early + " " + t(() => make()));
