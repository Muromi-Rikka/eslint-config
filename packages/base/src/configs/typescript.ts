import type { OptionsTypescript, Rules, TypedFlatConfigItem } from "../types";
import { GLOB_TS, GLOB_TSX } from "../globs";
import { interopDefault } from "../utils";

export async function typescript(options: OptionsTypescript = {}): Promise<TypedFlatConfigItem[]> {
  const {
    componentExts: componentExtensions = [],
    overrides = {},
    tsconfigPath,
    typeAware = false,
  } = options;

  const tseslint = await interopDefault(import("typescript-eslint"));

  const files = [
    GLOB_TS,
    GLOB_TSX,
    ...componentExtensions.map(extension => `**/*.${extension}`),
  ];

  const typeAwareRules = {
    "dot-notation": "off",
    "no-implied-eval": "off",
    "no-throw-literal": "off",
    "ts/await-thenable": "error",
    "ts/dot-notation": [
      "error",
      { allowKeywords: true },
    ],
    "ts/no-floating-promises": "error",
    "ts/no-for-in-array": "error",
    "ts/no-implied-eval": "error",
    "ts/no-misused-promises": [
      "error",
      { checksVoidReturn: false },
    ],
    "ts/no-unnecessary-type-assertion": "error",
    "ts/no-unsafe-argument": "error",
    "ts/no-unsafe-assignment": "error",
    "ts/no-unsafe-call": "error",
    "ts/no-unsafe-member-access": "error",
    "ts/no-unsafe-return": "error",
    "ts/only-throw-error": "error",
    "ts/restrict-plus-operands": [
      "error",
      {
        allowAny: false,
        allowBoolean: false,
        allowNullish: false,
        allowNumberAndString: false,
        allowRegExp: false,
      },
    ],
    "ts/restrict-template-expressions": [
      "error",
      {
        allowAny: false,
        allowBoolean: false,
        allowNullish: false,
        allowNumber: true,
      },
    ],
    "ts/unbound-method": "error",
  } as Rules;

  return [
    {
      files,
      languageOptions: {
        parser: tseslint.parser,
        parserOptions: {
          ecmaFeatures: { jsx: true },
          ecmaVersion: "latest",
          sourceType: "module",
          ...(componentExtensions.length > 0 && {
            extraFileExtensions: componentExtensions.map(extension => `.${extension}`),
          }),
          ...(typeAware && { projectService: true, tsconfigRootDir: tsconfigPath }),
        },
      },
      name: "renton/typescript/setup",
      plugins: {
        ts: tseslint.plugin as any,
      },
    },
    {
      files,
      name: "renton/typescript/rules",
      rules: {
        ...tseslint.configs.eslintRecommended.rules,
        ...(tseslint.configs.strict as any).rules,

        "no-dupe-class-members": "off",
        "no-loss-of-precision": "off",
        "no-redeclare": "off",
        "no-unused-vars": "off",

        "ts/ban-ts-comment": [
          "error",
          { "ts-expect-error": "allow-with-description", "ts-ignore": true },
        ],
        "ts/consistent-type-definitions": ["error", "interface"],
        "ts/consistent-type-imports": [
          "error",
          { disallowTypeAnnotations: false, prefer: "type-imports" },
        ],
        "ts/no-dynamic-delete": "off",
        "ts/no-empty-object-type": [
          "error",
          { allowInterfaces: "with-single-extends" },
        ],
        "ts/no-explicit-any": "off",
        "ts/no-non-null-assertion": "off",
        "ts/no-require-imports": "off",
        "ts/no-unused-vars": [
          "error",
          {
            args: "after-used",
            argsIgnorePattern: "^_",
            ignoreRestSiblings: true,
            vars: "all",
            varsIgnorePattern: "^_",
          },
        ],
        "ts/prefer-literal-enum-member": [
          "error",
          { allowBitwiseExpressions: true },
        ],

        ...overrides,
      },
    },
    ...(typeAware
      ? [
          {
            files,
            name: "renton/typescript/type-aware",
            rules: {
              ...typeAwareRules,
            },
          },
        ]
      : []),
  ];
}
