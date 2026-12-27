// The known bound or function of a loop keeps its value while the
// function waits at a `yield` or an `await`: a use after the wait does not throw. Where the
// declaration did not run, a use throws after a wait too.
const attempt = async (name: string, run: () => any): Promise<void> => {
  try {
    const result = run();
    const seen: unknown[] = [];
    if (result[Symbol.iterator] || result[Symbol.asyncIterator]) {
      for await (const value of result) seen.push(value);
    } else {
      seen.push(await result);
    }
    console.log(name, seen.join(" "));
  } catch (error) {
    console.log(name, (error as Error).name, (error as Error).message);
  }
};
const numbers = new Float64Array(64).fill(3);
const items: { x: number }[] = Array.from({ length: 64 }, () => ({ x: -1 }));
function* generatorNestedBound(op: number): Generator<unknown> {
  let result: any;
  switch (op) {
    case 0:
      const WIDTH = 8;
      yield "wait";
      result = 0;
      for (let i = 0; i < 8; i++) {
        for (let j = 0; j < WIDTH; j++) {
          result += numbers[i * 8 + j];
        }
      }
      break;
    default:
      yield "wait";
      result = 0;
      for (let i = 0; i < 8; i++) {
        for (let j = 0; j < WIDTH; j++) {
          result += numbers[i * 8 + j];
        }
      }
  }
  yield result;
}
function* generatorOuterBound(op: number): Generator<unknown> {
  let result: any;
  switch (op) {
    case 0:
      const ROUNDS = 5;
      yield "wait";
      for (let round = 0; round < ROUNDS; round++) {
        for (let i = 0; i < 64; i++) {
          const item = items[i];
          item.x = round + i;
        }
      }
      result = items[63].x;
      break;
    default:
      yield "wait";
      for (let round = 0; round < ROUNDS; round++) {
        for (let i = 0; i < 64; i++) {
          const item = items[i];
          item.x = round + i;
        }
      }
      result = items[63].x;
  }
  yield result;
}
function* generatorWaitInside(op: number): Generator<unknown> {
  let result: any;
  switch (op) {
    case 0:
      const WIDTH = 8;
      yield "wait";
      result = 0;
      for (let i = 0; i < 3; i++) {
        yield "wait";
        for (let j = 0; j < WIDTH; j++) {
          result += numbers[i * 8 + j];
        }
      }
      break;
    default:
      yield "wait";
      result = 0;
      for (let i = 0; i < 3; i++) {
        yield "wait";
        for (let j = 0; j < WIDTH; j++) {
          result += numbers[i * 8 + j];
        }
      }
  }
  yield result;
}
async function asyncNestedBound(op: number): Promise<unknown> {
  let result: any;
  switch (op) {
    case 0:
      const WIDTH = 8;
      await null;
      result = 0;
      for (let i = 0; i < 8; i++) {
        for (let j = 0; j < WIDTH; j++) {
          result += numbers[i * 8 + j];
        }
      }
      break;
    default:
      await null;
      result = 0;
      for (let i = 0; i < 8; i++) {
        for (let j = 0; j < WIDTH; j++) {
          result += numbers[i * 8 + j];
        }
      }
  }
  return result;
}
async function asyncOuterBound(op: number): Promise<unknown> {
  let result: any;
  switch (op) {
    case 0:
      const ROUNDS = 5;
      await null;
      for (let round = 0; round < ROUNDS; round++) {
        for (let i = 0; i < 64; i++) {
          const item = items[i];
          item.x = round + i;
        }
      }
      result = items[63].x;
      break;
    default:
      await null;
      for (let round = 0; round < ROUNDS; round++) {
        for (let i = 0; i < 64; i++) {
          const item = items[i];
          item.x = round + i;
        }
      }
      result = items[63].x;
  }
  return result;
}
async function asyncWaitInside(op: number): Promise<unknown> {
  let result: any;
  switch (op) {
    case 0:
      const WIDTH = 8;
      await null;
      result = 0;
      for (let i = 0; i < 3; i++) {
        await null;
        for (let j = 0; j < WIDTH; j++) {
          result += numbers[i * 8 + j];
        }
      }
      break;
    default:
      await null;
      result = 0;
      for (let i = 0; i < 3; i++) {
        await null;
        for (let j = 0; j < WIDTH; j++) {
          result += numbers[i * 8 + j];
        }
      }
  }
  return result;
}
async function* asyncGeneratorNestedBound(op: number): AsyncGenerator<unknown> {
  let result: any;
  switch (op) {
    case 0:
      const WIDTH = 8;
      yield "wait";
      await null;
      result = 0;
      for (let i = 0; i < 8; i++) {
        for (let j = 0; j < WIDTH; j++) {
          result += numbers[i * 8 + j];
        }
      }
      break;
    default:
      yield "wait";
      await null;
      result = 0;
      for (let i = 0; i < 8; i++) {
        for (let j = 0; j < WIDTH; j++) {
          result += numbers[i * 8 + j];
        }
      }
  }
  yield result;
}
async function* asyncGeneratorOuterBound(op: number): AsyncGenerator<unknown> {
  let result: any;
  switch (op) {
    case 0:
      const ROUNDS = 5;
      yield "wait";
      await null;
      for (let round = 0; round < ROUNDS; round++) {
        for (let i = 0; i < 64; i++) {
          const item = items[i];
          item.x = round + i;
        }
      }
      result = items[63].x;
      break;
    default:
      yield "wait";
      await null;
      for (let round = 0; round < ROUNDS; round++) {
        for (let i = 0; i < 64; i++) {
          const item = items[i];
          item.x = round + i;
        }
      }
      result = items[63].x;
  }
  yield result;
}
async function* asyncGeneratorWaitInside(op: number): AsyncGenerator<unknown> {
  let result: any;
  switch (op) {
    case 0:
      const WIDTH = 8;
      yield "wait";
      await null;
      result = 0;
      for (let i = 0; i < 3; i++) {
        yield "wait";
              await null;
        for (let j = 0; j < WIDTH; j++) {
          result += numbers[i * 8 + j];
        }
      }
      break;
    default:
      yield "wait";
      await null;
      result = 0;
      for (let i = 0; i < 3; i++) {
        yield "wait";
              await null;
        for (let j = 0; j < WIDTH; j++) {
          result += numbers[i * 8 + j];
        }
      }
  }
  yield result;
}
async function main(): Promise<void> {
  await attempt("generatorNestedBound 0", () => generatorNestedBound(0));
  await attempt("generatorOuterBound 0", () => generatorOuterBound(0));
  await attempt("generatorWaitInside 0", () => generatorWaitInside(0));
  await attempt("asyncNestedBound 0", () => asyncNestedBound(0));
  await attempt("asyncOuterBound 0", () => asyncOuterBound(0));
  await attempt("asyncWaitInside 0", () => asyncWaitInside(0));
  await attempt("asyncGeneratorNestedBound 0", () => asyncGeneratorNestedBound(0));
  await attempt("asyncGeneratorOuterBound 0", () => asyncGeneratorOuterBound(0));
  await attempt("asyncGeneratorWaitInside 0", () => asyncGeneratorWaitInside(0));
  await attempt("asyncNestedBound 1", () => asyncNestedBound(1));
  await attempt("asyncOuterBound 1", () => asyncOuterBound(1));
  await attempt("asyncWaitInside 1", () => asyncWaitInside(1));
  await attempt("asyncGeneratorNestedBound 1", () => asyncGeneratorNestedBound(1));
  await attempt("asyncGeneratorOuterBound 1", () => asyncGeneratorOuterBound(1));
  await attempt("asyncGeneratorWaitInside 1", () => asyncGeneratorWaitInside(1));
  await attempt("generatorNestedBound 1", () => generatorNestedBound(1));
  await attempt("generatorOuterBound 1", () => generatorOuterBound(1));
  await attempt("generatorWaitInside 1", () => generatorWaitInside(1));
}
main();
export {};
