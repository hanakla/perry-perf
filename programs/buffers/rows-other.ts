console.log(JSON.stringify([1, 2].map((i) => ({ c: new ArrayBuffer(1), d: new Float64Array([i]), v: new DataView(new ArrayBuffer(1)), e: i }))));
