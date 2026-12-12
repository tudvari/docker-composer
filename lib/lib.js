const YAML = require('json2yaml');
const Ajv2020 = require('ajv/dist/2020');
const schema = require('../schema.json');

const ajv = new Ajv2020({allErrors: true, strict: false});
const validateStrict = ajv.compile(schema);

function createLooseSchema(sourceSchema) {
  const looseSchema = JSON.parse(JSON.stringify(sourceSchema));

  function allowUnknownProperties(node) {
    if (Array.isArray(node)) {
      node.forEach(allowUnknownProperties);
      return;
    }

    if (node === null || typeof node !== 'object') {
      return;
    }

    if (node.additionalProperties === false) {
      node.additionalProperties = true;
    }
    if (node.unevaluatedProperties === false) {
      node.unevaluatedProperties = true;
    }

    Object.values(node).forEach(allowUnknownProperties);
  }

  allowUnknownProperties(looseSchema);
  looseSchema.$id = 'compose_spec_loose.json';
  return looseSchema;
}

const validateLoose = ajv.compile(createLooseSchema(schema));

/**
 * Generate compose file from a JSON document
 * @param {object} inputJSON - Compose configuration represented as a JavaScript object.
 * @param {{allowUnknownFields?: boolean}} [options] - Validation options.
 * @return {string} The generated compose file in YAML format.
 */
function generateCompose(inputJSON, options = {}) {
  if (options === null || typeof options !== 'object' || Array.isArray(options)) {
    throw new TypeError('Options must be an object.');
  }

  const allowUnknownFields = options.allowUnknownFields ?? true;
  if (typeof allowUnknownFields !== 'boolean') {
    throw new TypeError('allowUnknownFields must be a boolean.');
  }

  const validate = allowUnknownFields ? validateLoose : validateStrict;
  if (!validate(inputJSON)) {
    throw new Error(`Invalid input!: ${ajv.errorsText(validate.errors, {
      separator: '; ',
      dataVar: 'input',
    })}`);
  }

  return YAML.stringify(inputJSON);
}

module.exports = {
  generateCompose,
};
