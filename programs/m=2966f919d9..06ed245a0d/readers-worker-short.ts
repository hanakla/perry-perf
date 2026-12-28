import { Worker, isMainThread, parentPort, workerData } from "node:worker_threads";
function grown(tail: string) { return { s: "g".repeat(20) + tail }; }

if (!isMainThread) {
  parentPort!.postMessage([workerData.s.length, workerData.s.slice(-6), workerData.s]);
} else {
  const sent = grown("sent");
  const worker = new Worker(new URL(import.meta.url), { workerData: sent });
  sent.s += "later";
  worker.on("message", (m) => { console.log(m[0], m[1], m[2] === grown("sent").s, sent.s.slice(-5)); });
}
