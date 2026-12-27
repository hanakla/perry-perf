const o = { b: 2 };
function spreadLiteral(c: boolean): any { return { a: 1, ...(c && { b: 2 }) }; }
function spreadOutside(c: boolean): any { return { a: 1, ...(c && o) }; }
for (const c of [true, false]) console.log(JSON.stringify(spreadLiteral(c)), JSON.stringify(spreadOutside(c)));
