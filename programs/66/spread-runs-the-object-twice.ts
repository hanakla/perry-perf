type Box = { items: number[] };
let calls = 0;
const box: Box = { items: [] };
function get(): Box { calls++; return box; }
for (let i = 0; i < 50; i++) get().items.push(...[i, i]);
console.log(calls, box.items.length);
