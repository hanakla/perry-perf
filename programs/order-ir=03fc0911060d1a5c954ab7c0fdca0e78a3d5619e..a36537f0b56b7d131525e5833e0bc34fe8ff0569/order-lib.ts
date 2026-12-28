export class Rows { n: number; constructor(n: number) { this.n = n; } tag() { return new Tag(this.n); } }
export class Tag { n: number; constructor(n: number) { this.n = n; } get() { return this.n; } rows() { return new Rows(this.n); } }
