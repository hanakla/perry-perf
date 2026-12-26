function* gen() { yield "x".repeat(1000).split(""); }
let a;
for (let i = 0; i < 10000; i++) [a] = gen();
console.log(a.length);
