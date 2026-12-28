// A module that imports itself: every exported function may run early.
import * as self from "./cycle-await.ts";
const step = async (n: number) => n;
const name = (p: Promise<any>) => p.then((v) => String(v), (e) => (e as Error).name[0]);
const first = [name(self.make()), name(self.read()), name(make())];
export async function make() { return new Box(await step(1)).x; }
export async function read() { return Box.n + (await step(1)); }
export class Box { static n = 5; x: number; constructor(x: number) { this.x = x; } }
Promise.all(first).then(async (r) => console.log(r.join(" "), "|", await name(make()), await name(read()), self.Box === Box));
