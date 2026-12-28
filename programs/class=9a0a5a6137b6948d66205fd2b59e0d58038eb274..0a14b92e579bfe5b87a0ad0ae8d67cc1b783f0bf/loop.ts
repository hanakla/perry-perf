// Two modules that import each other: only the other module calls these functions before the class is declared.
import { seen, make } from "./loop-owner.ts";
Promise.all(seen).then(async (r) => console.log(r.join(" "), "|", await make(4)));
