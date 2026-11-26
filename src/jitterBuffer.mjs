import { Transform } from "node:stream";
import __moduleDefault67 from "./config/jitter-buffer.mjs";
const parseJitterBufferMs = __moduleDefault67;
import calculateJitterBufferTargetBytes from "./audio/jitter-buffer-policy.mjs";

function createJitterBuffer() {
  const targetBytes = calculateJitterBufferTargetBytes(parseJitterBufferMs());
  let bufferedChunks = [];
  let bufferedBytes = 0;
  let primed = targetBytes === 0;
  return new Transform({
    transform(chunk, _encoding, callback) {
      if (primed) {
        this.push(chunk);
        callback();
        return;
      }
      bufferedChunks.push(chunk);
      bufferedBytes += chunk.length;
      if (bufferedBytes >= targetBytes) {
        primed = true;
        this.push(Buffer.concat(bufferedChunks, bufferedBytes));
        bufferedChunks = [];
        bufferedBytes = 0;
      }
      callback();
    },
    flush(callback) {
      if (bufferedBytes) this.push(Buffer.concat(bufferedChunks, bufferedBytes));
      callback();
    },
  });
}

export default createJitterBuffer;
