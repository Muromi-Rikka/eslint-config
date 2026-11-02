import type { OptionsFiles, OptionsIsInEditor, OptionsOverrides, TypedFlatConfigItem } from "../types";

import { GLOB_TESTS } from "../globs";
import { interopDefault } from "../utils";

let _pluginTest: any;

export async function test(
  options: OptionsFiles & OptionsIsInEditor & OptionsOverrides = {},
): Promise<TypedFlatConfigItem[]> {
  const {
    files = GLOB_TESTS,
    isInEditor = false,
    overrides = {},
  } = options;

  const [
    pluginVitest,
    pluginNoOnlyTests,
  ] = await Promise.all([
    interopDefault(import("@vitest/eslint-plugin")),
    // @ts-expect-error missing types
    interopDefault(import("eslint-plugin-no-only-tests")),
  ] as const);

  // eslint-disable-next-line unicorn/no-top-level-assignment-in-function -- intentional caching pattern
  _pluginTest ||= {
    ...pluginVitest,
    rules: {
      ...pluginVitest.rules,
      // extend `test/no-only-tests` rule
      ...pluginNoOnlyTests.rules,
    },
  };

  return [
    {
      name: "renton/test/setup",
      plugins: {
        test: _pluginTest,
      },
    },
    {
      files,
      name: "renton/test/rules",
      rules: {
        // Disables
        "antfu/no-top-level-await": "off",
        "no-unused-expressions": "off",

        "test/consistent-test-it": [
          "error",
          { fn: "it", withinDescribe: "it" },
        ],
        "test/no-identical-title": "error",
        "test/no-import-node-test": "error",
        "test/no-only-tests": isInEditor ? "warn" : "error",
        "test/prefer-hooks-in-order": "error",
        "test/prefer-lowercase-title": "error",
        "ts/explicit-function-return-type": "off",

        ...overrides,
      },
    },
  ];
}
