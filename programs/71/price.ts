// An object of an unknown type in a loop that builds a line.
const price: any = { valueOf: () => 1200, toString: () => "¥1,200" };
let line = "";
for (const p of [price, price]) line = line + p + ",";
let sum = "";
for (const p of [price, price]) sum += p;
console.log(line, sum);
