const list: any = [{ id: 1 }, null];
Object.defineProperty(list, 1, {
  configurable: true,
  get() {
    list.length = 1;
    return JSON.stringify(list);
  },
});
console.log(JSON.stringify(list));
