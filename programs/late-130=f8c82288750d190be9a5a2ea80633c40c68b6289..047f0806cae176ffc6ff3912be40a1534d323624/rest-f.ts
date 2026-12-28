// The forms next to the fixed ones; one letter per form: R ReferenceError, T TypeError, else the value.
const t = (f: () => any): string => { try { return String(f()); } catch (e) { return (e as Error).name[0]; } };
const early = [t(() => viaVar()), t(() => viaEnv()), t(() => viaArrow()), t(() => viaMixin()), t(() => viaGen()), t(() => viaBlock()), t(() => viaSpread()), t(() => viaReflect()), t(() => viaKeys())];
var V = class { x = 1; };
const Named = class Inner { static self = t(() => new Named().x); static own = t(() => new Inner().x); x = 2; };
const Anon = class { static self = t(() => new Anon().x); x = 3; };
const { D1 = class { x = 4; } } = {} as any;
const Mixin = (B: any) => class extends B { m = 6; };
class Root { r = 5; }
const Mixed = Mixin(Root);
const Gen = class { x = 7; };
function viaVar() { return new V().x; }
function viaEnv() { return new Named().x; }
function viaArrow() { return (() => new Anon().x)(); }
function viaMixin() { return new Mixed().m; }
function viaGen() { return [...(function* () { yield new Gen().x; })()][0]; }
function viaBlock() { { return new D1().x; } }
function viaSpread() { return new Gen(...([] as [])).x; }
function viaReflect() { return Reflect.construct(Gen, []).x; }
function viaKeys() { return Object.keys(Gen).length; }
const late = [t(() => viaVar()), t(() => viaEnv()), t(() => viaArrow()), t(() => viaMixin()), t(() => viaGen()), t(() => viaBlock()), t(() => viaSpread()), t(() => viaReflect()), t(() => viaKeys())];
console.log(early.join(""), Named.self, Named.own, Anon.self, late.join(""));
