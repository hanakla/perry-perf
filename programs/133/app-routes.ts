const routes = listRoutes({ home: "/", about: "/about" });
const keys = Object.keys;

function listRoutes(table: Record<string, string>) {
  return keys(table).map((name) => table[name]);
}
console.log(routes);
// Node: ReferenceError: Cannot access 'keys' before initialization
// main: [ '/', '/about' ]
