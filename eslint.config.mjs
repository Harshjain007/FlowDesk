import js from "@eslint/js"
import globals from "globals"
import tseslint from "typescript-eslint"
import eslintPluginPrettier from "eslint-plugin-prettier"
import eslintConfigPrettier from "eslint-config-prettier"

export default [
    js.configs.recommended,

    ...tseslint.configs.recommended,

    {
        files: ["**/*.ts"],

        languageOptions: {
            parser: tseslint.parser,

            globals: {
                ...globals.node,
            },
        },

        plugins: {
            prettier: eslintPluginPrettier,
        },

        rules: {
            "prettier/prettier": "error",

            "@typescript-eslint/no-unused-vars": [
                "error",
                {
                    argsIgnorePattern: "^_",
                },
            ],
        },
    },

    eslintConfigPrettier,
]
