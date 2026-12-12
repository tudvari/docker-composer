# Contributing

Contributions to `docker-composer` are welcome. For substantial changes, open an issue first to discuss the proposed behavior. Please follow the [Code of Conduct](CODE_OF_CONDUCT.md).

## Development setup

Use Node.js 24 (CI also checks Node.js 22 and 26) and install the locked dependencies:

```sh
npm ci
```

The test suite includes a `docker compose config` compatibility check. Docker Compose CLI must be installed, but a running Docker daemon is not required.

## Checks

Before opening a pull request, run:

```sh
npm test
npm run linter
```

If you change `schema.json`, regenerate the published TypeScript declarations and include the updated file:

```sh
npm run generate-ts-types
```

When checking that committed declarations are still generated from the schema, run the generator on a clean worktree and confirm it leaves `index.d.ts` unchanged:

```sh
npm run generate-ts-types
git diff --exit-code -- index.d.ts
```

To review the npm package contents, run:

```sh
npm pack --dry-run --json
```

The `files` allowlist in `package.json` intentionally excludes development tools, tests, and agent instructions. Update it only when a new file is needed at runtime or as package documentation.

## Compose schema and behavior

- Keep `schema.json` aligned with the [Compose Specification schema](https://github.com/compose-spec/compose-spec/blob/main/schema/compose-spec.json).
- Preserve `licenses/compose-spec-LICENSE` when updating the bundled schema.
- Keep `index.d.ts` synchronized by running `npm run generate-ts-types`.
- Unknown fields are preserved by default; `allowUnknownFields: false` enables strict validation. Add tests for changes to either mode.
- The Compose `version` field remains optional and does not select a schema.

## Pull requests

Describe the user-visible change and list the checks you ran. For Compose compatibility changes, include a representative configuration or CLI validation result. Keep changes focused; include regenerated `index.d.ts` when required by a schema change, but avoid unrelated generated artifacts.
