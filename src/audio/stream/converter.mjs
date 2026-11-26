import { Readable } from "node:stream";

function toNodeReadable(body) {
  if (body && typeof body.getReader === "function") return Readable.fromWeb(body);
  return body;
}

export default toNodeReadable;
