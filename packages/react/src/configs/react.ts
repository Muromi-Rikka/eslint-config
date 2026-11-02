import type { OptionsOverrides, Rules, TypedFlatConfigItem } from "@renton/eslint-config";
import { interopDefault } from "@renton/eslint-config/utils";
import { GLOB_REACT, GLOB_REACT_TS } from "../globs";

export async function react(options: OptionsOverrides = {}): Promise<TypedFlatConfigItem[]> {
  const {
    overrides = {},
  } = options;

  const pluginReact = await interopDefault(import("@eslint-react/eslint-plugin"));
  const pluginReactHooks = await interopDefault(import("eslint-plugin-react-hooks"));
  const pluginReactRefresh = await interopDefault(import("eslint-plugin-react-refresh"));

  const files = [GLOB_REACT, GLOB_REACT_TS];

  return [
    {
      files,
      name: "renton/react/setup",
      plugins: {
        "react": pluginReact,
        "react-hooks": pluginReactHooks,
        "react-refresh": pluginReactRefresh,
      },
      settings: {
        react: {
          version: "detect",
        },
      },
    },
    {
      files,
      name: "renton/react/rules",
      rules: {
        ...pluginReact.configs.recommended.rules,
        // Conflicts with `unicorn/name-replacements`, which expands `Ref` → `Reference`:
        // no ref name can satisfy both rules. Keep unicorn's expansion, name refs `*Reference`.
        // The `@eslint-react/` key overwrites the recommended spread entry before
        // `renameRules` maps it to `react/` (see base `renamePluginInConfigs`).
        "@eslint-react/naming-convention-ref-name": "off",
        "react-hooks/exhaustive-deps": "warn",
        "react-hooks/rules-of-hooks": "error",
        "react-refresh/only-export-components": [
          "warn",
          { allowConstantExport: true },
        ],
        ...overrides,
      } as Rules,
    },
    {
      files,
      name: "renton/react/perfectionist",
      rules: {
        "perfectionist/sort-jsx-props": [
          "error",
          { order: "asc", type: "natural" },
        ],
      },
    },
  ];
}
