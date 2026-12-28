import { Worker } from "node:worker_threads";
const seen: string[] = [];
process.on("exit", () => console.log(`messages=${seen.filter((s) => s.startsWith("m")).length} exits=${seen.filter((s) => s.startsWith("x")).length} order=${seen.join(",")}`));


process.env.PERRY_PARENT_BEFORE = "before";
delete process.env.PERRY_PARENT_AFTER;

const inherited = new Worker("./env-worker.cjs", { workerData: "inherited" });
process.env.PERRY_PARENT_AFTER = "after";

const explicit = new Worker("./env-worker.cjs", {
  workerData: "explicit",
  env: { PERRY_MANUAL: 42 as any, PERRY_BOOLEAN: true as any },
});

for (const worker of [inherited, explicit]) {
  worker.on(
    "message",
    (message: any) => seen.push(`m-${message.label}`),
  );
  worker.on("exit", (code) => seen.push(`x${code}-${worker === inherited ? "inherited" : "explicit"}`));
}

export {};
