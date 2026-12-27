// One letter per early form of the parity case: R is the ReferenceError, else the value.
const t = (f: () => any): string => { try { return String(f())[0]; } catch (e) { return (e as Error).name[0]; } };
let once = "";
try { once = String(onceDeclared()); } catch (e) { once = (e as Error).name[0]; }
const early = [t(() => decl()), t(() => expr()), t(() => ret()), t(() => self()), t(() => levels()), t(() => unused())];
class Base { x = 5; }
function onceDeclared() { class D extends Base {} return new D().x; }
function decl() { class D extends Base {} return new D().x; }
function expr() { const D = class extends Base {}; return new D().x; }
function ret() { return new (class extends Base {})().x; }
function self() { class D extends Base { c() { return new D(); } } return new D().c().x; }
function levels() { class D extends Base {} class E extends D {} return new E().x; }
function unused() { class D extends Base {} return "n"; }
console.log("once declaration expression returned self levels unused:", once, early.join(" "));
