import { make, read, plain } from "./loop-owner.ts";
export function startMake() { return settle2(() => make(2)); }
export function startRead() { return settle2(() => read()); }
export function startCopy() { return settle2(async () => plain()); }
function settle2(f: () => Promise<any>) { return f().then((v) => String(v), (e) => (e as Error).name[0]); }
