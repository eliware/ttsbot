import __moduleDefault76 from "./loader.mjs";
const createReplacementLoader = __moduleDefault76;
import __moduleDefault77 from "./replacer.mjs";
const createTextReplacer = __moduleDefault77;

const loadReplacements = createReplacementLoader();
const replaceText = createTextReplacer({ loadReplacements });

export default replaceText;
