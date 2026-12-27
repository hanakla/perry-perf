// Perry only: the conversion disposes the arena under the view.
const out: string[] = []
const run = (name: string, call: (view: any, operand: any) => unknown) => {
  const arena = NativeArena.alloc(64)
  const view = arena.view(Uint32Array, 4, 12)
  try {
    out.push(`${name} ${call(view, { valueOf() { arena.dispose(); return 9 } })}`)
  } catch (error: any) {
    out.push(`${name} ${error.name}`)
  }
}
run('indexOf', (view, operand) => view.indexOf(undefined, operand))
run('lastIndexOf', (view, operand) => view.lastIndexOf(undefined, operand))
run('includes', (view, operand) => view.includes(undefined, operand))
run('fillU32', (view, operand) => NativeMemory.fillU32(view as Uint32Array, operand))
console.log(out.join(', '))
