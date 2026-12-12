import {defineConfig, globalIgnores} from "eslint/config";
import js from "@eslint/js";
import globals from "globals";

const baseConfig = {
  extends: [js.configs.recommended],
  languageOptions: {
    ecmaVersion: "latest",
    globals: globals.node,
  },
};

export default defineConfig([
  globalIgnores(["coverage/**"]),
  {
    ...baseConfig,
    files: ["**/*.js", "**/*.cjs"],
    languageOptions: {
      ...baseConfig.languageOptions,
      sourceType: "commonjs",
    },
  },
  {
    ...baseConfig,
    files: ["**/*.mjs"],
    languageOptions: {
      ...baseConfig.languageOptions,
      sourceType: "module",
    },
  },
]);
