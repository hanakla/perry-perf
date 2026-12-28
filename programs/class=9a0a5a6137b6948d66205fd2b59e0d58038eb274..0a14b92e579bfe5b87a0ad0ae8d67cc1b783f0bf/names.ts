// Names a program can write that look like the compiler's own.
const t = (f: () => any): string => { try { return String(f()); } catch (e) { return (e as Error).name[0]; } };
let ran = 0;
function f() { ran++; return 7; }
let r = "";
function scope() { let __perry_class_heritage_User = f(); class D extends User {} return __perry_class_heritage_User + ran + typeof D; }
r += t(() => early()) + " ";
let __perry_class_heritage_Top = f();
class User {}
class Top {}
class __anon_class_User { v = 1; }
class __anon_class_Sub extends User { v = 2; }
function early() { return t(() => new __anon_class_User().v) + t(() => new __anon_class_Sub().v); }
console.log(r + scope(), ran, __perry_class_heritage_Top, early());
