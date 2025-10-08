import globals from "globals";
import tseslint from "typescript-eslint";
import { defineConfig } from "eslint/config";
import prettierPlugin from "eslint-plugin-prettier";

export default defineConfig([
    {
        files: ["**/*.{js,mjs,cjs,ts,mts,cts}"],
        languageOptions: {
            globals: { ...globals.browser, ...globals.node },
            parser: tseslint.parser,
        },
        plugins: {
            "@typescript-eslint": tseslint.plugin,
            prettier: prettierPlugin,
        },
        rules: {
            // ---- Style & format ----
            indent: ["error", 4, { SwitchCase: 1 }],
            semi: ["error", "always"],
            quotes: ["error", "double"],
            "no-mixed-spaces-and-tabs": "off",
            "space-before-function-paren": ["error", "never"],
            "prettier/prettier": ["warn", { useTabs: false, tabWidth: 4 }],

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
