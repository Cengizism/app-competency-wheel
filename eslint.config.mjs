import nextPlugin from "@next/eslint-plugin-next";
import reactHooks from "eslint-plugin-react-hooks";
import tsParser from "@typescript-eslint/parser";

const files = ["**/*.{js,jsx,mjs,ts,tsx}"];

export default [
  {
    ignores: [".next/**", "out/**", "coverage/**", "node_modules/**"],
  },
  {
    files,
    languageOptions: {
      parser: tsParser,
    },
    ...nextPlugin.flatConfig.recommended,
  },
  {
    files,
    ...nextPlugin.flatConfig.coreWebVitals,
  },
  {
    files,
    plugins: {
      "react-hooks": reactHooks,
    },
    rules: {
      "react-hooks/rules-of-hooks": "error",
      "react-hooks/exhaustive-deps": "error",
    },
  },
];
