import js from "@eslint/js";
import tseslint from "typescript-eslint";

export default tseslint.config(
  { ignores: ["node_modules/**", ".npm-cache/**", "coverage/**", "dist/**", ".next/**", "next-env.d.ts"] },
  {
    files: ["scripts/**/*.mjs"],
    languageOptions: {
      globals: { process: "readonly", console: "readonly", setTimeout: "readonly", clearTimeout: "readonly" },
    },
  },
  js.configs.recommended,
  ...tseslint.configs.recommended,
);
