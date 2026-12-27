// The names that typed arrays define, on receivers that the program declares.
function owned(ints: Int8Array, floats: Float64Array, get: () => Int8Array) {
  const by = (a: number, b: number) => b - a;
  console.log(ints.at(-1), floats.at(0), get().at(1));
  console.log(ints.indexOf(2), ints.includes(3), floats.lastIndexOf(1));
  console.log(ints.join("-"), floats.toString());
  console.log(ints.slice(1).length, ints.subarray(1).length, floats.toReversed()[0]);
  console.log(ints.map((x) => x * 2)[0], floats.filter((x) => x > 1).length);
  console.log(ints.reduce((a, b) => a + b, 0), floats.some((x) => x > 2), ints.every((x) => x > 0));
  console.log(ints.find((x) => x < 3), ints.findLast((x) => x < 3), ints.findIndex((x) => x === 1));
  floats.sort();
  ints.sort(by);
  floats.set([9], 1);
  ints.fill(4, 2);
  floats.reverse();
  ints.copyWithin(0, 1);
  console.log(ints.toSorted()[0], floats.with(0, 7)[0], [...ints.keys()].length, [...floats.values()].length);
  floats.forEach((x) => console.log(x));
}
const ints = new Int8Array([3, 1, 2]);
owned(ints, new Float64Array([3, 1, 2]), () => ints);
