// The input of the review comment: the program ends with the error.
console.log("start");
const B = class { static x = (B as any).y; static y = 1; };
console.log("not reached", B.x);
