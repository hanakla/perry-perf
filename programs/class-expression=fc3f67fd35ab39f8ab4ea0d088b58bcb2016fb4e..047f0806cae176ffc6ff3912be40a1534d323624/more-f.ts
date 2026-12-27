// One letter per form: R ReferenceError, T TypeError, else the value.
const t = (f: () => any): string => { try { return String(f())[0]; } catch (e) { return (e as Error).name[0]; } };
let direct = "", block = "";
try { const Direct = class { static made = new Direct(); x = 1; }; direct = "n"; } catch (e) { direct = (e as Error).name[0]; }
try { const Block = class { static { new Block(); } x = 1; }; block = "n"; } catch (e) { block = (e as Error).name[0]; }
function inFunction() { const early = t(() => make()); const C = class { x = 1; }; function make() { return new C().x; } return early + t(() => make()); }
function inFunctionOnce() { const early = t(() => make()); const C = class { x = 1; }; function make() { return new C().x; } return early + t(() => make()); }
function declared() { const early = t(() => make()); class C { x = 2; } function make() { return new C().x; } return early + t(() => make()); }
let top = "";
{ top += t(() => make()); const C = class { x = 3; }; top += t(() => make()); function make() { return new C().x; } }
const A = class { x = 4; }, B = t(() => makeA());
const D = t(() => makeE()), E = class { x = 5; };
function makeA() { return new A().x; }
function makeE() { return new E().x; }
console.log(direct, block, inFunction(), inFunction(), inFunctionOnce(), declared(), top, B, t(() => makeA()), D, t(() => makeE()));
