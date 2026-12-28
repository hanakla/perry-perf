// The class names its own binding while it is evaluated, at the top level of the module.
let log: string[] = [];
const name = (e: unknown) => (e as Error).name[0];
const C = class { static made = (() => { try { new C(); return "n"; } catch (e) { return name(e); } })(); static { try { new C(); log.push("n"); } catch (e) { log.push(name(e)); } } x = 1; };
const N = class Inner { static made = (() => { try { new N(); return "n"; } catch (e) { return name(e); } })(); static own = new Inner().x; x = 2; };
console.log(C.made, log.join(""), N.made, N.own, new C().x, new N().x);
