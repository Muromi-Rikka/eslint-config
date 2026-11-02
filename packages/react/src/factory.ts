import { renton } from "@renton/eslint-config";
import { tailwindcss } from "@renton/eslint-config-frontend";
import { renamePluginInConfigs } from "@renton/eslint-config/utils";
import type { OptionsReact, TypedFlatConfigItem } from "./types";
import { next } from "./configs/next";
import { react } from "./configs/react";
import { tanstackQuery } from "./configs/tanstack-query";
import { tanstackRouter } from "./configs/tanstack-router";

export const PLUGIN_RENAMING_REACT: Record<string, string> = {
  "@eslint-react": "react",
};

export async function rentonReact(
  options: OptionsReact = {},
  ...userConfigs: TypedFlatConfigItem[]
): Promise<TypedFlatConfigItem[]> {
  const {
    next: enableNext = false,
    react: enableReact = true,
    tailwindcss: enableTailwindcss = false,
    tailwindcssConfigPath,
    tanstackQuery: enableTanstackQuery = false,
    tanstackRouter: enableTanstackRouter = false,
    ...baseOptions
  } = options;

  if (enableTailwindcss && !tailwindcssConfigPath) {
    throw new Error("`tailwindcssConfigPath` is required when `tailwindcss` is enabled");
  }

  const baseConfigs = await renton(baseOptions);

  const configs: TypedFlatConfigItem[] = [];

  if (enableReact) {
    configs.push(...(await react()));
  }

  if (enableNext) {
    configs.push(...(await next()));
  }

  if (enableTanstackQuery) {
    configs.push(...(await tanstackQuery()));
  }

  if (enableTanstackRouter) {
    configs.push(...(await tanstackRouter()));
  }

  const renamedConfigs = renamePluginInConfigs(configs, PLUGIN_RENAMING_REACT);
  const allConfigs = [
    ...baseConfigs,
    ...renamedConfigs,
  ];

  if (enableTailwindcss) {
    allConfigs.push(...(await tailwindcss({ cssConfigPath: tailwindcssConfigPath! })));
  }

  if (userConfigs.length > 0) {
    allConfigs.push(...userConfigs);
  }

  return allConfigs;
}
