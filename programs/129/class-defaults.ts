// Classes in a parameter default that read a later parameter.
const t = (name: string, f: () => any) => { try { console.log(name, JSON.stringify(f())); } catch (e: any) { console.log(name, e.name); } };
function late(C: any = class { m() { return b; } }, b: any = 3) { return new C().m(); }
t("method after", () => late());
t("method after, passed", () => late(undefined, 5));
function now(a: any = new (class { m() { return b; } })().m(), b: any = 3) { return a; }
t("method now", () => now());
t("method now, not taken", () => now(1));
function field(a: any = new (class { x = b; })().x, b: any = 3) { return a; }
t("field now", () => field());
function stat(a: any = (class { static x = b; }).x, b: any = 3) { return a; }
t("static now", () => stat());
function heritage(a: any = class extends B {}, B: any = Object) { return typeof a; }
t("heritage now", () => heritage());
function inClosure(a: any = (() => { class C { m() { return b; } } return new C().m(); })(), b: any = 3) { return a; }
t("class in a closure now", () => inClosure());
function inClosureLate(a: any = [() => { class C { m() { return b; } } return new C().m(); }].slice(), b: any = 3) { return a[0](); }
t("class in a closure after", () => inClosureLate());
function bodyClass(a: any = (() => b)(), b: any = 3) { class C { m() { return b; } } b++; return new C().m(); }
t("class in the body", () => bodyClass(1));
