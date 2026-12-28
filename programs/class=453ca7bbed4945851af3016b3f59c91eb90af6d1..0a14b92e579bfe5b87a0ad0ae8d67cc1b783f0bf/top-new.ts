// The superclass is read by a statement of the module, before its declaration: the program ends there.
process.on("exit", (code) => console.log("exit", code));
new (class extends C {})();
class C {}
console.log("not reached");
