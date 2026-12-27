async function* stock(i: number) {
  yield 0;
  const counts = [10, 20, 30];
  if (counts[i] === undefined) yield "none";
  else yield "some";
}

const steps = stock(5);
await steps.next();
console.log((await steps.next()).value);
export {};
