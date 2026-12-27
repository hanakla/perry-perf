// The message of the error for an iterator whose `next` can not be called.
const of = (iterator: any): any => ({ [Symbol.iterator]: () => iterator });
const messages: string[] = [];
function loop(name: string, source: any) {
  try {
    for (const item of source) messages.push(`${name}: item ${item}`);
  } catch (error: any) {
    messages.push(`${name}: ${error.constructor.name}: ${error.message}`);
  }
}
loop("5", of({ next: 5 }));
loop("0", of({ next: 0 }));
loop("NaN", of({ next: NaN }));
loop("undefined", of({ next: undefined }));
loop("missing", of({}));
loop("null", of({ next: null }));
loop("string", of({ next: "next" }));
loop("object", of({ next: {} }));
const map: any = new Map([["x", 1]]);
map.next = 5;
loop("map", of(map));
console.log(messages.join(" | "));
