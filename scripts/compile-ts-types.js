const fs = require('fs');
const path = require('path');
const compiler = require('json-schema-to-typescript');

const apiDeclarations = `
export interface GenerateOptions {
  /**
   * Allow unknown Compose fields and preserve them in the generated YAML.
   * Known fields are validated in either mode.
   * @default true
   */
  allowUnknownFields?: boolean;
}

export declare function generate(
  inputJSON: ComposeSpecification,
  options?: GenerateOptions,
): string;
`;

/**
 * Helper function to generate typescript types from json schema
 */
async function runner() {
  const compiledTs = await compiler.compileFromFile(
      path.resolve(__dirname, '../schema.json'));
  fs.writeFileSync('index.d.ts', `${compiledTs}${apiDeclarations}`);
  console.log('Types are generated..');
}

runner();

