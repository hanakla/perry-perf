// Functions of another module, copied here. There they ran before their class was declared.
import { early, make, read, isBox, later } from "./owner.ts";
const t = (f: () => any): string => { try { return String(f()); } catch (e) { return (e as Error).name[0]; } };
function twice() { return make(2).x + read(); }
console.log(early, "|", t(() => make(1).x), t(read), t(() => isBox(make(3))), t(twice), later());
