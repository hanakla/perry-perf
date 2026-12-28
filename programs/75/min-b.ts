function* gen() {
  const list = [];
  for (let i = 0; i < 1000; i++) list.push({ i });
  yield list.length;
}
function first() {
  const [a] = gen();
  return a;
}
for (let i = 0; i < 10000; i++) first();
console.log(first());
