// The body of a class expression without a name reads the binding that holds the class.
const t = (f: () => any): string => { try { return String(f()); } catch (e) { return (e as Error).name[0]; } };
const A = class { v = 1; static x = t(() => new A().v); };
const B = class { static n = 2; static make() { return B.n; } static x = t(() => this.make()); };
let r = ""; try { const c = class { static x = new c(); }; r = typeof c.x; } catch (e) { r = (e as Error).name[0]; }
console.log(A.x, B.x, r);
