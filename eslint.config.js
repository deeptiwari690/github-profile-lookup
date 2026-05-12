import js from "@eslint/js";
import tseslint from "typescript-eslint";

export default tseslint.config(
  {
    files: ["**/*.js", "**/*.ts"],
    extends: js.configs.recommended,
  },
  {
    files: ["**/*.ts"],
    extends: tseslint.configs.recommended,
  },
);