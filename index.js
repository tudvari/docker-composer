const lib = require('./lib/lib.js');

/**
 * Generate compose file from a JSON document
 * @param {object} inputJSON - Compose configuration represented as a JavaScript object.
 * @param {{allowUnknownFields?: boolean}} [options] - Validation options.
 * @return {string} The generated compose file in YAML format.
 */
function generateCompose(inputJSON, options) {
  return lib.generateCompose(inputJSON, options);
}

module.exports = {
  generate: generateCompose,
};
