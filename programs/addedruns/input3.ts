const m: any = new Map();
m["2"] = 2; m["1"] = 1;
console.log(JSON.stringify(m), Object.keys(m).join(), Object.values(m).join());
