const printed: string[] = [], print = console.log.bind(console);
console.log = (text: any) => { printed.push(String(text)); };
try {
const list: any = [{ id: 1 }, null];
Object.defineProperty(list, 1, {
  configurable: true,
  get() {
    list.length = 1;
    return JSON.stringify(list);
  },
});
console.log(JSON.stringify(list));
} catch (e) { printed.push(String(e)); }
print(JSON.stringify(printed));
