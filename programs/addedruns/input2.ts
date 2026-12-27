const m: any = new Map();
m.toJSON = () => "again";
console.log(JSON.stringify({ toJSON: () => m }, ["a"]));
