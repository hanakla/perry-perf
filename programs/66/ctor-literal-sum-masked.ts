class B {
  board: number[] = [1, 2, 3, 4, 5, 6, 7, 8];
  sum(n: number): number { let s = 0; for (let i = 0; i < n; i++) s += this.board[i & 7]; return s; }
}
console.log(new B().sum(1000));
