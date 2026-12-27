function f(a: any, b?: any): any { return a; }
console.log(f.length + " " + ((a: any, b?: any) => a).length + " " + ((a: any, b = 1) => a).length);
