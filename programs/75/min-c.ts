function* inner() {
  const list = [];
  for (let i = 0; i < 1000; i++) list.push({ i });
  yield list.length;
}
function* outer() { yield* inner(); }
let a;
for (let i = 0; i < 10000; i++) [a] = outer();
console.log(a);
