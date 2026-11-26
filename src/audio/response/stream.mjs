import __moduleDefault32 from "../stream/converter.mjs";
const toNodeReadable = __moduleDefault32;

function createResponseStream(body) {
  const source = toNodeReadable(body);
  return source && typeof source.pipe === "function" ? source : null;
}

export default createResponseStream;
