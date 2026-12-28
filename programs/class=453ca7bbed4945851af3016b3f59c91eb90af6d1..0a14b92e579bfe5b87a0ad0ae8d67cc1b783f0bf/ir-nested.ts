// Classes and generators nested in a class body, and classes in functions, all after their declarations: the code must be that of main.
class Base { static n = 2; v = 1; static make() { function* f() { yield new Base().v; } return [...f()][0]; } static nested() { class In { static go() { return new Base().v + Base.n; } } return In.go(); } static sub() { class D extends Base { w = 3; } return new D().w; } }
function once(): number { class D extends Base { x = 4; } return new D().x + new D().v; }
function many(k: number): number { class D extends Base { x = k; } return new D().x; }
function named(): string { class D extends Base {} return "named"; }
export function expression() { return class extends Base { y = 5; }; }
let sum = once(); for (let i = 0; i < 50; i++) sum += many(i) + Base.make() + Base.nested() + Base.sub();
console.log(sum, named(), new (expression())().y);
