import { StringDecoder } from "node:string_decoder";
const d: any = new StringDecoder("utf8");
d.extra = 1;
Object.defineProperty(d, "g", { enumerable: true, get() { return 2; } });
console.log(JSON.stringify(Object.values(d)), JSON.stringify(Object.entries(d)));
