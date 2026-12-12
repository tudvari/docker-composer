# Agent guide

## Project overview

This is a CommonJS Node.js library that validates a Compose configuration object and serializes it to YAML.

- `index.js` exposes the public `generate` function.
- `lib/lib.js` validates inputs and generates YAML.
- `schema.json` is the bundled Compose Specification schema.
- `index.d.ts` is generated from `schema.json`; regenerate it with `npm run generate-ts-types` after schema changes.

The generator accepts unknown Compose fields by default and preserves them in the output. Use `{allowUnknownFields: false}` to reject fields outside the bundled schema. The Compose `version` field is optional and does not select a schema.

## Setup and checks

- Install dependencies with `npm ci`.
- Run tests with `npm test`. The CLI compatibility test requires `docker compose`; it does not need a running Docker daemon.
- Run lint with `npm run linter`.
- After changing the Compose schema, run `npm run generate-ts-types` and verify the generated `index.d.ts` is up to date.
- Use `npm pack --dry-run --json` to check the published package contents; `package.json` has an intentional `files` allowlist.

## Change guidance

- Keep the schema and generated TypeScript declarations in sync.
- Add focused tests for new validation or serialization behavior.
- Preserve the Apache-2.0 notice for the bundled Compose schema in `licenses/compose-spec-LICENSE`.
