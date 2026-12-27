const log: string[] = [];
const w = async (n: number) => { log.push("arg"); return n; };
const call = async () => make(await w(1));
const build = async () => new Thing(await w(1)).n;
const early = [call(), build()].map((p) => p.catch((e) => e.name));
const seen = log.join();
const make = (n: number) => n + 1;
const Thing = class { n: number; constructor(n: number) { this.n = n; } };
Promise.all(early).then((r) => console.log(r.join(), "|", seen));
