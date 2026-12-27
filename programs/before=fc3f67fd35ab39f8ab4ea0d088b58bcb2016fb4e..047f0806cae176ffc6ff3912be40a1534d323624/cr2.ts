// One letter per form: R ReferenceError, T TypeError, else the value.
const t = (f: () => any): string => { try { return String(f())[0]; } catch (e) { return (e as Error).name[0]; } };
let r = "";
try { const A = class { static x = (A as any).y; static y = 1; }; r += "v"; } catch (e) { r += (e as Error).name[0]; }
const out: string[] = [];
const read = class { static x = (() => { try { return String(read.y); } catch (e) { return (e as Error).name[0]; } })(); static y = 1; };
const after = class { static y = 1; static x = t(() => after.y); };
const write = class { static y = 1; static x = t(() => (write.y = 2)); };
const call = class { static m() { return 3; } static x = t(() => call.m()); };
const block = class { static y = 4; static x = ""; static { this.x = t(() => block.y); } };
const named = class Inner { static y = 5; static x = t(() => named.y); static z = t(() => Inner.y); };
const made = class Inner { static x = t(() => new made()); static z = t(() => new Inner()); };
const same = class same { static y = 6; static x = t(() => same.y); static z = t(() => new same()); };
console.log(r, read.x[0], after.x, write.x, call.x, block.x, "|", named.x, named.z, made.x, made.z, "|", same.x, same.z);
