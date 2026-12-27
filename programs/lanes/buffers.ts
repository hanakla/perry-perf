const rows = (f: (i: number) => any): string => JSON.stringify([f(0), f(1), f(2)]);
const own: any = new Uint8Array(1);
own.toJSON = () => undefined;
console.log(rows((i) => ({ a: Buffer.from([i]), b: new Uint8Array(1), c: new ArrayBuffer(1), d: new Float64Array([i]), e: i })));
console.log(JSON.stringify({ a: Buffer.from([1]), b: new Uint8Array(1) }), JSON.stringify({ a: Buffer.alloc(0) }, null, 1).replace(/\s/g, ""));
console.log(rows((i) => ({ a: i ? own : null, b: i })), JSON.stringify({ own }));
