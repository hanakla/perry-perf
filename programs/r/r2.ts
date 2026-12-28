const run = (make: () => any): string => {
  let reads = 0;
  const m = make(), holder: any = { a: m, b: 1 };
  m.toJSON = () => { Object.defineProperty(holder, "b", { enumerable: true, get() { reads++; return 2; } }); return 0; };
  return JSON.stringify(holder) + " " + reads;
};
console.log("Map", run(() => new Map()), "Object", run(() => ({})));
