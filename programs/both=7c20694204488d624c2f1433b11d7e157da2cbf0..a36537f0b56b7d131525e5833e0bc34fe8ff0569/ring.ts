// Two modules that import each other: a function of the one is copied into the other, which runs before the class is declared.
import { seen, make } from "./ring-owner.ts";
console.log(seen, "|", make(4).x);
