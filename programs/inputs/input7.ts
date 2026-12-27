const m: any = new Map();
m[""] = 42;
console.log(JSON.stringify(Object.values(m)), JSON.stringify(Object.entries(m)));
