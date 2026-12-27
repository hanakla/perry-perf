const cache: any = new Map();
cache.name = "users";
const set: any = new Set(); set.name = "ids";
const job: any = Promise.resolve(); job.name = "load";
const date: any = new Date(0); date.name = "start";
console.log([cache, set, job, date].map((o) => JSON.stringify(Object.entries(o))).join(" "), "|", [cache, set, job].map((o) => JSON.stringify(o)).join(" "), "|", [cache, set, job].map((o) => JSON.stringify(Object.values(o))).join(" "));
