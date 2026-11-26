import __moduleDefault101 from "./logger.mjs";
const logNodeWarning = __moduleDefault101;

function registerNodeWarningListener({ processObject = process, log }) {
  processObject.on("warning", (warning) => logNodeWarning(warning, log));
}

export default registerNodeWarningListener;
