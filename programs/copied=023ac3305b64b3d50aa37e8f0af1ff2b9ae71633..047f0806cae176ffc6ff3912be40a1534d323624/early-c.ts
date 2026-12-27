// One letter per early form of the parity case: R is the ReferenceError, else the first letter of the value.
const t = (f: () => any): string => { try { return String(f())[0]; } catch (e) { return (e as Error).name[0]; } };
function all() { return [t(() => readConst()), t(() => readLet()), t(() => readClass()), t(() => make()), t(() => makeGen()), t(() => readGen()), t(() => nested()), t(() => returned()()), t(() => callback()), t(() => write())].join(""); }
const early = all();
const rate = 3;
let count = 4;
class Order { total = 5; static unit = "EUR"; }
function readConst() { return (() => rate)(); }
function readLet() { return (() => count)(); }
function readClass() { return (() => Order.unit)(); }
function make() { return (() => new Order().total)(); }
function makeGen() { return [...(function* () { yield new Order().total; })()][0]; }
function readGen() { return [...(function* () { yield rate; })()][0]; }
function nested() { return (() => (() => new Order().total + rate)())(); }
function returned() { return () => new Order().total; }
function callback() { return [1, 2].map((n) => n * rate).join(); }
function write() { return (() => { count = 4; return count; })(); }
console.log(early, all());
