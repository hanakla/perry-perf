import { createSecretKey } from "node:crypto";
const secret: any = createSecretKey(Buffer.from([1, 2, 3]));
const lengths = [Object.keys(secret), Object.keys({ ...secret }), Object.keys(Object.assign({}, secret))].map((k) => k.length);
const key: any = await crypto.subtle.generateKey({ name: "AES-GCM", length: 128 }, true, ["encrypt"]);
lengths.push(Object.keys(key).length, Object.keys({ ...key }).length);
console.log("keys listed and copied", lengths.join(" "));
