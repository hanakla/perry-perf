class Bag { items: number[] = []; addAll(more: number[]) { this.items.push(...more); } }
type Item = { n: number };
const nums = [1, 2, 3], objs: Item[] = [{ n: 1 }, { n: 2 }];
function pushLocal(list: number[], more: number[]) { list.push(...more); return list.length; }
function pushTypedNums(o: { items: number[] }, more: number[]) { o.items.push(...more); return o.items.length; }
function pushTypedObjs(o: { items: Item[] }, more: Item[]) { o.items.push(...more); return o.items.length; }
function pushAny(o: any, more: any) { o.items.push(...more); return o.items.length; }
function pushValueFirst(o: { items: number[] }, more: number[]) { o.items.push(0, ...more); return o.items.length; }
const bag = new Bag();
for (let i = 0; i < 3; i++) bag.addAll(nums);
console.log(pushLocal([], nums), pushTypedNums({ items: [] }, nums), pushTypedObjs({ items: [] }, objs));
console.log(pushAny({ items: [] }, nums), pushValueFirst({ items: [] }, nums), bag.items.length);
