async function firstReading(count: number) {
  const readings = new Float64Array(count);
  const first = await readings[0];
  return first === undefined ? "no readings" : first;
}
console.log(await firstReading(0));
export {};
