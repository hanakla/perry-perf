// Sends the samples on at the first loud one. The loop goes on over the rest.
const { port1, port2 } = new MessageChannel()
const samples = new Float64Array(8192)
samples[10] = 0.9
let sent = false
let lost = 0
samples.forEach((sample) => {
  if (sample === undefined) lost++
  if (!sent && sample > 0.5) {
    sent = true
    port1.postMessage(samples.buffer, [samples.buffer])
  }
})
console.log(sent, lost, samples.length)
port1.close()
port2.close()
