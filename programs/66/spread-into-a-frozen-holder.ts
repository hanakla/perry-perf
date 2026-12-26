const frozen = Object.freeze({ items: [] as number[] });
const other: number[] = [];
for (let i = 0; i < 50; i++) { frozen.items.push(...[i, i]); other.push(i); }
console.log(frozen.items.length, other.length);
