function* gen() {
  const list = [];
  for (let i = 0; i < 1000; i++) list.push({ i });
  yield list.length;
}
let a;
for (let i = 0; i < 10000; i++) [a] = gen();
console.log(a);
