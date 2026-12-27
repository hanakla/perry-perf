function sizeOf(m: any): any { return m.size; }
console.log(sizeOf(new Map([[1, 2]])), sizeOf(new Set([1])), sizeOf({ size: 3 }), sizeOf([]));
