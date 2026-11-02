import type { OptionsOverrides, Rules, TypedFlatConfigItem } from "../types";
import { GLOB_MARKDOWN_CODE, GLOB_SRC, GLOB_SRC_EXT, GLOB_TESTS } from "../globs";
import { ensurePackages, interopDefault } from "../utils";

export async function e18e(options: OptionsOverrides = {}): Promise<TypedFlatConfigItem[]> {
  const {
    overrides = {},
  } = options;

  await ensurePackages(["@e18e/eslint-plugin"]);

  const pluginE18e = await interopDefault(import("@e18e/eslint-plugin"));

  return [
    {
      files: [GLOB_SRC],
      name: "renton/e18e/rules",
      plugins: {
        e18e: pluginE18e,
      },
      rules: {
        ...pluginE18e.configs.recommended.rules,

        // These can change runtime behavior, so they're not safe to autofix blindly
        "e18e/prefer-array-at": "off",
        "e18e/prefer-array-from-map": "off",
        "e18e/prefer-array-to-reversed": "off",
        "e18e/prefer-array-to-sorted": "off",
        "e18e/prefer-array-to-spliced": "off",
        "e18e/prefer-spread-syntax": "off",

        // `unicorn` reports the same patterns; keep one source of truth
        "unicorn/no-array-from-fill": "off",
        "unicorn/prefer-array-some": "off",
        "unicorn/prefer-code-point": "off",
        "unicorn/prefer-date-now": "off",
        "unicorn/prefer-includes": "off",
        "unicorn/prefer-regexp-test": "off",
        "unicorn/prefer-url-can-parse": "off",

        ...overrides,
      } as Rules,
    },
    {
      files: [
        `**/scripts/${GLOB_SRC}`,
        `**/cli/${GLOB_SRC}`,
        `**/cli.${GLOB_SRC_EXT}`,
        ...GLOB_TESTS,
        GLOB_MARKDOWN_CODE,
      ],
      name: "renton/e18e/relaxed",
      rules: {
        // Regexes in tests and scripts are built per case; Markdown code fences
        // are already scanned as part of the raw Markdown file
        "e18e/prefer-static-regex": "off",
      } as Rules,
    },
  ];
}
