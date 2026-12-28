console.log(JSON.stringify({ a: Buffer.from([1]), b: new Uint8Array(1) }), JSON.stringify({ a: Buffer.alloc(0), b: new Uint8Array(1) }, null, 1).replace(/\s/g, ""));
