const h: any = new Headers();
Object.defineProperty(h, "g", { enumerable: true, get() { delete h.later; return 0; } });
h.later = 1;
console.log(JSON.stringify(Object.entries(h)), JSON.stringify(Object.values(h)));
