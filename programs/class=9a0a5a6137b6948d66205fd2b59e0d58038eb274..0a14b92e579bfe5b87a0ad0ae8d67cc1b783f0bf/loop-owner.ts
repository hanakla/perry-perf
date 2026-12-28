import { startMake, startRead, startCopy } from "./loop-user.ts";
const step = async (n: number) => n;
export const seen = [startMake(), startRead(), startCopy()];
export class Box { static n = 5; x: number; constructor(x: number) { this.x = x; } }
export async function make(x: number) { return new Box(await step(x)).x; }
export async function read() { Box.n = await step(6); return Box.n; }
export function plain() { return Box.n; }
