import { Same, First, Second } from "./e-lib.ts";
const same: any = new Same();
const first: any = new First();
const second: any = new Second();
console.log([same.x, (Same as any).s, same.label(), Same.name, first.a, first.b, second.a, second.b, First.name, Second.name, first instanceof First, first instanceof Second].join(" "));
