console.log(JSON.stringify([1, 2].map((i) => ({ a: Buffer.from([i]), b: new Uint8Array(1), e: i }))));
