function* inner() { yield 1; }
function* outer() { yield* inner(); }
let a;
for (let i = 0; i < 1000000; i++) [a] = outer();
console.log(a);
