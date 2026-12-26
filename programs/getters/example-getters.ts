function first(a?: any) { return a; }
const list: any = [1, 2];
list.__defineGetter__(1, () => { console.log("read"); return 2; });
first(...(list as [any]));
