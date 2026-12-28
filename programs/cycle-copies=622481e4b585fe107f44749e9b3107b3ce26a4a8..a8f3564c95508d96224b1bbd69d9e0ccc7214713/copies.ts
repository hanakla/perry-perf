// In an import cycle: exported functions with a closure that reads a class, called early by the importer alone, and copied to code that runs late.
import { seen } from "./copies-user.ts";
const t = (f: () => any): string => { try { return String(f()); } catch (e) { return (e as Error).name[0]; } };
export function viaMap() { return [1].map((n) => new Box(n).x)[0]; }
export function viaArrow() { return (() => new Box(2).x)(); }
export function viaRead() { return (() => Box.n)(); }
export function viaLet() { return (() => rate)(); }
export class Box { static n = 5; x: number; constructor(x: number) { this.x = x; } }
export let rate = 7;
const a = viaMap(), b = viaArrow(), c = viaRead(), d = viaLet();
function late() { return viaMap() + viaArrow() + viaRead() + viaLet(); }
console.log(seen, "|", a, b, c, d, late());
