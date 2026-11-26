import __moduleDefault47 from "./ignored.mjs";
const logIgnoredInteraction = __moduleDefault47;
import __moduleDefault48 from "./received.mjs";
const logReceivedInteraction = __moduleDefault48;
import __moduleDefault49 from "./unknown.mjs";
const logUnknownInteractionCommand = __moduleDefault49;
import __moduleDefault50 from "./completed.mjs";
const logCompletedInteraction = __moduleDefault50;

function createInteractionLogger(log) {
  return {
    ignored: (interaction) => logIgnoredInteraction(log, interaction),
    received: (interaction) => logReceivedInteraction(log, interaction),
    unknown: (interaction) => logUnknownInteractionCommand(log, interaction),
    completed: (interaction) => logCompletedInteraction(log, interaction),
  };
}

export default createInteractionLogger;
