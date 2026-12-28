const out: string[] = [];
const run = (name: string, f: () => any) => { try { out.push(name + "=" + String(f())); } catch (e: any) { out.push(name + "=" + e.name); } };
function plus(get: any = () => b, a: any = +[get], b: any = 3) { return a; }
const ap: any = Array.prototype;
run("set valueOf", () => { ap.valueOf = function (this: any) { return this[0](); }; return "ok"; });
run("+valueOf", () => plus());
run("later", () => plus(undefined, 1));
run("delete", () => delete ap.valueOf);
run("set toPrimitive", () => { ap[Symbol.toPrimitive] = function (this: any) { return this[0](); }; return "ok"; });
run("+toPrimitive", () => plus());
run("delete", () => delete ap[Symbol.toPrimitive]);
console.log(out.join(" "));
