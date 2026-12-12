# docker-composer

Generate Docker Compose YAML from a JavaScript configuration object.

[![Build & Test](https://github.com/tudvari/docker-composer/actions/workflows/nodejs.yml/badge.svg)](https://github.com/tudvari/docker-composer/actions/workflows/nodejs.yml)
[![npm version](https://badge.fury.io/js/docker-composer.svg)](https://badge.fury.io/js/docker-composer)
[![CodeQL](https://github.com/tudvari/docker-composer/actions/workflows/codeql-analysis.yml/badge.svg)](https://github.com/tudvari/docker-composer/actions/workflows/codeql-analysis.yml)
## About the package

Generate Docker Compose YAML from a JavaScript object. The bundled validation schema follows the current [Compose Specification](https://github.com/compose-spec/compose-spec/blob/main/schema/compose-spec.json). Docker Compose implementations may support different subsets of the specification, so validate runtime compatibility with the Compose CLI you use.


See the [Docker Compose file reference](https://docs.docker.com/reference/compose-file/) for supported configuration.

The top-level `version` field is optional and deprecated by Compose. It remains accepted for backward compatibility. By default, unknown fields are preserved in the generated YAML; set `allowUnknownFields: false` to reject fields not in the bundled specification. Known fields are validated in either mode.

The bundled schema is from the [Compose Specification project](https://github.com/compose-spec/compose-spec) and is licensed under Apache-2.0; see `licenses/compose-spec-LICENSE`.

### Version 6.0.0

This major release updates validation and TypeScript definitions to the current Compose Specification. The deprecated top-level `version` field is optional, and unknown fields are preserved by default. See the [release notes](https://github.com/tudvari/docker-composer/blob/master/ReleaseNotes.md) for details.

## Usage

```javascript
const composer = require('docker-composer');
const inputJSON = {
  services: {
    web: {
      image: 'nginx:latest',
      ports: ['8080:80'],
    },
  },
};

const generatedYML = composer.generate(inputJSON);

// Optional: reject fields outside the bundled Compose Specification.
const strictlyValidatedYML = composer.generate(inputJSON, {
  allowUnknownFields: false,
});
```

## Full Example

### Input

```json
{
  "services": {
    "nginx": {
      "ports": ["80"],
      "image": "nginx:latest"
    },
    "http": {
      "ports": ["443"],
      "image": "apache:latest"
    }
  }
}
```
### Result
```yml
---
  services:
    nginx:
      ports:
        - "80"
      image: "nginx:latest"
    http:
      ports:
        - "443"
      image: "apache:latest"
```

### License

Copyright (c) 2015 Tibor Udvari. Released under the MIT license. See [LICENSE](https://github.com/tudvari/docker-composer/blob/master/LICENSE) for details.

## Contributing

See [CONTRIBUTING.md](https://github.com/tudvari/docker-composer/blob/master/CONTRIBUTING.md) for development setup, checks, and contribution guidance.


