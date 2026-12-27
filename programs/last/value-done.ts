// An object of the program with the keys of an iterator result, in an async function.
async function page(items: number[]) { await null; return { value: items.length, done: true }; }
async function kept(items: number[]) { await null; const r = { value: items[0], done: false }; return JSON.stringify(r); }
async function passed(items: number[]) { await null; return JSON.stringify({ value: items[0], done: false }); }
const show = async () => console.log(JSON.stringify(await page([1, 2])), await kept([7]), await passed([8]));
show();
