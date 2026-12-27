// One letter per early form of the parity case: R is the ReferenceError, else the value.
const t = (f: () => any): string => { try { return String(f())[0]; } catch (e) { return (e as Error).name[0]; } };
const early = [t(() => make()), t(() => named()), t(() => letClass()), t(() => derived()), t(() => twice()), t(() => read()), t(() => write()), t(() => call()), t(() => inst()), t(() => type())];
{ const Twice = class { v = 1; }; new Twice(); }
const Box = class { static n = 6; static m() { return 7; } x = 5; };
const Named = class Inner { x = 5; };
let Let = class { x = 5; };
const Derived = class extends Box {};
const Twice = class { v = 5; };
function make() { return new Box().x; }
function named() { return new Named().x; }
function letClass() { return new Let().x; }
function derived() { return new Derived().x; }
function twice() { return new Twice().v; }
function read() { return Box.n; }
function write() { return (Box.n = 6); }
function call() { return Box.m(); }
function inst() { return ({}) instanceof Box; }
function type() { return typeof Box; }
console.log("new named let derived twice read write call instanceof typeof:", early.join(" "));
