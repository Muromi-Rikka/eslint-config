# @renton/eslint-config-frontend

## 2.1.0

### Minor Changes

- Upgrade bundled ESLint plugins and tooling to their latest versions: `eslint` ^10.14.0, `@eslint/markdown` ^9.0.0, `globals` ^17.14.0, plus `eslint-typegen`, `@types/node` and `tsdown`. Rule type definitions in `typegen.ts` regenerated accordingly.

### Patch Changes

- Updated dependencies []:
  - @renton/eslint-config@2.1.0

## 2.0.0

### Major Changes

- Sync upstream antfu v10.0.0 and sxzz v8.9.2.
  
  ### Breaking changes
  
  - `antfu/reasonable-newline` is enabled in the stylistic config. Complex object
    literals, arrays, and ternaries are now split across lines. Run `eslint --fix`
    once after upgrading; the diff is formatting only.
  - `pnpm/yaml-enforce-settings` now requires `trustPolicyExcludePrune: true` in
    `pnpm-workspace.yaml`. `eslint --fix` prepends the key automatically. pnpm 12
    honors it; pnpm 11 reports it as an unrecognized setting and ignores it.
  - Vue: `eslint-plugin-vue` is replaced by `eslint-plugin-vuekit`, which requires
    ESLint 10 and Node `^24.11.0 || >=26.0.0`. **Vue 2 support is dropped** — the
    `vueVersion` option is removed, so a Vue 3-only config is the only
    shape left.
  
  ### Features
  
  - New opt-in `e18e` option backed by `@e18e/eslint-plugin` (performance and
    modernization rules). Off by default; enable with `e18e: true` or pass rule
    overrides. Behavior-changing rewrites such as `prefer-array-at` and
    `prefer-spread-syntax` stay off, and rules duplicated by `unicorn` are turned
    off while the option is active.
  
  ### Changed
  
  - `package.json` key ordering covers `inlinedDependencies`, `prettier`, `tsdown`,
    and a dedicated `devEngines` order.
  - pnpm workspace and package.json path patterns accept bracket notation.
  - `unicorn/name-replacements` ignores the `e18e` product name.
  - Catalog plugins bumped (notably `eslint-plugin-antfu` 3.3, `typescript-eslint`
    8.72, `eslint-plugin-perfectionist` 5.13, `eslint-plugin-jsdoc` 65.4).
  
  ### Upgrade
  
  ```bash
  pnpm up -r @renton/eslint-config @renton/eslint-config-react @renton/eslint-config-vue
  pnpm eslint . --fix
  ```

### Patch Changes

- Updated dependencies []:
  - @renton/eslint-config@2.0.0

## 1.2.1

### Patch Changes

- Align all packages on the 1.2.1 release train so every package in the monorepo shares the same version.
- Updated dependencies []:
  - @renton/eslint-config@1.2.1

## 1.2.0

### Minor Changes

- Align the remaining packages on the 1.2.0 release train so every package in the monorepo shares the same version.

## 1.1.1

### Patch Changes

- Updated dependencies [`5c687b3`, `5c687b3`]:
  - @renton/eslint-config@1.2.0

## 1.1.0

### Minor Changes

- Upgrade all dependencies to latest versions, including eslint 10.10, tsdown 0.23, vitest 5, typescript-eslint 8.69, and eslint-plugin-unicorn 74.

### Patch Changes

- Updated dependencies []:
  - @renton/eslint-config@1.1.0

## 0.2.0

### Minor Changes

- [#1](https://github.com/Muromi-Rikka/eslint-config/pull/1) [`22621a5`](https://github.com/Muromi-Rikka/eslint-config/commit/22621a59402cc9135717e73800c5c8d16c0c271f) Thanks [@Muromi-Rikka](https://github.com/Muromi-Rikka)! - Add eslint-comments, baseline browser checking, and eslint-typegen integration
  
  - **base**: Add `@eslint-community/eslint-plugin-eslint-comments` (always-on, 5 rules for comment directive best practices)
  - **base**: Integrate `eslint-typegen` for generated rule types (`Rules`) and config name types (`ConfigNames`)
  - **frontend**: Add `eslint-plugin-baseline-js` for baseline browser compatibility checking (opt-in via `baseline` option)

### Patch Changes

- Updated dependencies [[`22621a5`](https://github.com/Muromi-Rikka/eslint-config/commit/22621a59402cc9135717e73800c5c8d16c0c271f)]:
  - @renton/eslint-config@0.2.0

## 0.1.2

### Patch Changes

- [`3406684`](https://github.com/Muromi-Rikka/eslint-config/commit/34066840091a987b58c886ca64e83297943e5208) Thanks [@Muromi-Rikka](https://github.com/Muromi-Rikka)! - Release v0.1.1
  
  - Enhanced package.json metadata and added MIT license to all packages
  - Updated test snapshots for pnpm plugin rules
- Updated dependencies [[`3406684`](https://github.com/Muromi-Rikka/eslint-config/commit/34066840091a987b58c886ca64e83297943e5208)]:
  - @renton/eslint-config@0.1.2

## 0.1.1

### Patch Changes

- Enhance package.json metadata and add MIT license to all packages
  
  - Added complete metadata to all package.json files (description, author, license, repository, bugs, homepage, keywords, engines)
  - Set Node.js version requirements: >= 26.0.0 for workspace, >= 24.0.0 for packages
  - Added MIT LICENSE file to root and all sub-packages
  - Updated README.md with corrected license information and Node.js version requirements
- Updated dependencies []:
  - @renton/eslint-config@0.1.1

## 0.1.0

### Minor Changes

- Initial release
  
  - `@renton/eslint-config` - Base ESLint flat config with TypeScript, Stylistic, and common plugins
  - `@renton/eslint-config-frontend` - Frontend config with Tailwind CSS support
  - `@renton/eslint-config-react` - React config with React Hooks, React Query, and Next.js support
  - `@renton/eslint-config-vue` - Vue config with Vue I18n support

### Patch Changes

- Updated dependencies []:
  - @renton/eslint-config@0.1.0
