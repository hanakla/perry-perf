const p = new Proxy([], {});
p.push(...[1, 2]);
console.log(p.length);
