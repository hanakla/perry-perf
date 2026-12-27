// No handler: the program ends with the error.
console.log("start");
const C = class { static made = new C(); };
console.log("not reached", C.made);
