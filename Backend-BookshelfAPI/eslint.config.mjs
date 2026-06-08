import globals from "globals";
import pluginJs from "@eslint/js";

/** @type {import('eslint').Linter.Config[]} */
export default [
  { files: ["**/*.js"], languageOptions: { sourceType: "commonjs" } },
  { languageOptions: { globals: { ...globals.node, process: "readonly" } } },
  pluginJs.configs.recommended,
  {
    rules: {
      "prefer-const": "error",
    },
  },
];
