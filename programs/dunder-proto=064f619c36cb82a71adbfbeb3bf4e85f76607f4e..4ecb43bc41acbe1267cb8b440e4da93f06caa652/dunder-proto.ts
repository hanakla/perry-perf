// The assignment `X.__proto__ = v` as the first use of a built-in constructor, one constructor per spelling.
const link: any = { inherited: 'link' }
const builtins: any = globalThis
const Syntax: any = SyntaxError
Syntax.__proto__ = link
;(URIError as any).__proto__ = link
;(EvalError as any)['__proto__'] = link
const Kind = builtins['Float' + '64Array']
Kind.__proto__ = link
const assign = (target: any, value: any) => { target.__proto__ = value }
assign(MessageEvent, link)
Reflect.set(Int32Array, '__proto__', link)
console.log([Syntax, URIError, EvalError, Kind, MessageEvent, Int32Array].map((c: any) => `${c.name}:${Object.getPrototypeOf(c) === link}:${Object.hasOwn(c, '__proto__')}`).join(' '))
