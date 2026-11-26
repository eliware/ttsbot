import { EventEmitter } from "node:events";
import { expect, test } from "@jest/globals";
import __moduleDefault34 from "../../../src/audio/stream-metrics/byte-counter.mjs";
const attachAudioByteCounter = __moduleDefault34;

test("counts bytes from each source chunk", () => {
  const source = new EventEmitter();
  const getAudioBytes = attachAudioByteCounter(source);
  source.emit("data", Buffer.alloc(2));
  source.emit("data", Buffer.alloc(3));
  expect(getAudioBytes()).toBe(5);
});
