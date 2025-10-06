import globals from "globals";
import tseslint from "typescript-eslint";
import { defineConfig } from "eslint/config";

export default defineConfig([
    {
        files: ["**/*.{js,mjs,cjs,ts,mts,cts}"],
        languageOptions: {
            globals: { ...globals.browser, ...globals.node },
            parser: tseslint.parser,
        },
        plugins: {
            "@typescript-eslint": tseslint.plugin,
        },
        rules: {
            // ---- Style & format ----
            indent: ["error", 4],
            semi: ["error", "always"],
            quotes: ["error", "double"],
            "no-mixed-spaces-and-tabs": "error",
            "space-before-function-paren": ["error", "never"],

            // ---- TypeScript strictness ----
            "@typescript-eslint/consistent-type-definitions": ["error", "type"], // cấm interface
            "@typescript-eslint/no-explicit-any": "error",
            "@typescript-eslint/no-non-null-assertion": "error",
            "@typescript-eslint/explicit-function-return-type": [
                "warn",
                { allowExpressions: true },
            ],
            "@typescript-eslint/no-unused-vars": ["warn", { argsIgnorePattern: "^_" }],

            // ---- Safety ----
            "no-unsafe-finally": "error",
            "no-unsafe-optional-chaining": "error",
        },
    },
    tseslint.configs.recommended,
]);
