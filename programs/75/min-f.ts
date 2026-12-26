function* gen() { yield 1; }
let a;
for (let i = 0; i < 1000000; i++) [a] = gen();
console.log(a);
