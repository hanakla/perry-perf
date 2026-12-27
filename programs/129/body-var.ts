function f(g: any = () => b, b: any = 3) { var b: any = 4; return [g(), b]; }
function boxed(g: any = [() => b].slice(), b: any = 3) { var b: any = 4; return [g[0](), b]; }
console.log(JSON.stringify([f(), boxed()]));
