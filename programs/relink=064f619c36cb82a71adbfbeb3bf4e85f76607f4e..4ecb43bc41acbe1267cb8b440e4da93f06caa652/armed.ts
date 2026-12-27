// The program calls console.log directly, which arms the write guard.
const link: any = { inherited: 'link' }
const constructors: any[] = [RangeError, CustomEvent, File, Int16Array, Map]
for (const constructor of constructors) Object.setPrototypeOf(constructor, link)
Reflect.setPrototypeOf(MessageEvent, null)
const kept = constructors.map((c) => `${c.name}:${Object.getPrototypeOf(c) === link}`)
console.log([...kept, `MessageEvent:${Object.getPrototypeOf(MessageEvent) === null}`].join(' '))
