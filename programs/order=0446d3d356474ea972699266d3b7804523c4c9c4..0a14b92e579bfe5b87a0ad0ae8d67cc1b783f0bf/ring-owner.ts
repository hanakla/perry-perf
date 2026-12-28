import { useMake, useRead, useNew } from "./ring-user.ts";
const t = (f: () => any): string => { try { return String(f()); } catch (e) { return (e as Error).name[0]; } };
export const seen = [t(useMake), t(useRead), t(useNew)].join(" ");
export class Box { static n = 5; x: number; constructor(x: number) { this.x = x; } }
export function make(x: number) { return new Box(x); }
export function read() { return Box.n; }
