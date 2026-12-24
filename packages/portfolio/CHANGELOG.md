# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

# [3.5.0](https://github.com/sabertaz/lab/compare/v3.4.0...v3.5.0) (2026-12-24)

### Bug Fixes

- **deps:** update dependencies (non-major) ([#1019](https://github.com/sabertaz/lab/issues/1019)) ([3495ea0](https://github.com/sabertaz/lab/commit/3495ea0f8e037f58560211e461a67588f66ebcb8))
- **deps:** update dependencies (non-major) ([#1023](https://github.com/sabertaz/lab/issues/1023)) ([299e6b6](https://github.com/sabertaz/lab/commit/299e6b6d22e2f4d063489dbcd980f7b30ad8e62d))
- **deps:** update dependencies (non-major) ([#1031](https://github.com/sabertaz/lab/issues/1031)) ([79d9fc0](https://github.com/sabertaz/lab/commit/79d9fc0bec6dcf2db4948791288736a102c5c02e))
- **deps:** update node.js to v26 ([#1045](https://github.com/sabertaz/lab/issues/1045)) ([7d500d8](https://github.com/sabertaz/lab/commit/7d500d818e06c288f1b879c859154342cef1381e))
- **deps:** update react-router monorepo to v8 ([#1021](https://github.com/sabertaz/lab/issues/1021)) ([39ffdfb](https://github.com/sabertaz/lab/commit/39ffdfb262b95ff472eed48c258a188b1d054bcb))

# [3.4.0](https://github.com/sabertazimi/lab/compare/v3.3.0...v3.4.0) (2026-06-08)

### Bug Fixes

- **deps:** update dependencies (non-major) ([#1001](https://github.com/sabertazimi/lab/issues/1001)) ([6c6e250](https://github.com/sabertazimi/lab/commit/6c6e2509c9c6529d88c8a2c8e2dded6092d959bd))
- **deps:** update dependencies (non-major) ([#989](https://github.com/sabertazimi/lab/issues/989)) ([339330b](https://github.com/sabertazimi/lab/commit/339330b72dd6a34848ab0c043a385e6fd847f02b))
- **deps:** update dependency lucide-react to v1 ([#996](https://github.com/sabertazimi/lab/issues/996)) ([b71fc47](https://github.com/sabertazimi/lab/commit/b71fc475a524bfb50f778ea7562b9ce2e518a43a))

# [3.3.0](https://github.com/sabertazimi/lab/compare/v3.2.0...v3.3.0) (2026-04-04)

### Bug Fixes

- **deps:** update dependencies (non-major) ([#968](https://github.com/sabertazimi/lab/issues/968)) ([996e387](https://github.com/sabertazimi/lab/commit/996e38713364c1f42b4db35e752d2196d77d168a))
- **deps:** update dependencies (non-major) ([#972](https://github.com/sabertazimi/lab/issues/972)) ([08ed245](https://github.com/sabertazimi/lab/commit/08ed245faeea1435b424e76b7ceae3cd45d219f2))
- **deps:** update dependencies (non-major) ([#977](https://github.com/sabertazimi/lab/issues/977)) ([1c857c1](https://github.com/sabertazimi/lab/commit/1c857c1671a79d8231208015caa2c8514247833a))
- **deps:** update dependencies (non-major) ([#980](https://github.com/sabertazimi/lab/issues/980)) ([cde33db](https://github.com/sabertazimi/lab/commit/cde33db75ad1eecd874d3684019322287d1e22b5))

# [3.2.0](https://github.com/sabertazimi/lab/compare/v3.1.0...v3.2.0) (2026-02-01)

### Features

- **agent-cli:** add config file support ([#953](https://github.com/sabertazimi/lab/issues/953)) ([d16e75c](https://github.com/sabertazimi/lab/commit/d16e75ce50eab2df3eac720b4ea21a8d609857b3))
- **agent-tools:** add Glob, Grep, WebSearch, and WebReader tools ([#959](https://github.com/sabertazimi/lab/issues/959)) ([3776f3a](https://github.com/sabertazimi/lab/commit/3776f3af039316a3e090be43a11ad0c199cbfcef))

# [3.1.0](https://github.com/sabertazimi/lab/compare/v3.0.0...v3.1.0) (2026-01-29)

### Features

- **bash-agent:** initialize Claude Code learning project ([#938](https://github.com/sabertazimi/lab/issues/938)) ([3e7dd4f](https://github.com/sabertazimi/lab/commit/3e7dd4f86fb00176ca69294d39af751e3b29286a))

### Performance Improvements

- [ImgBot] optimize images ([#937](https://github.com/sabertazimi/lab/issues/937)) ([4f59b84](https://github.com/sabertazimi/lab/commit/4f59b842c4496c14bd45c56670c7190ec0538f10))

# [3.0.0](https://github.com/sabertazimi/lab/compare/v2.5.0...v3.0.0) (2026-01-28)

- feat(rust)!: add rust learning workspace with rustlings, exercism, and docs (#935) ([cfa6854](https://github.com/sabertazimi/lab/commit/cfa6854932c3bf4476e99c39403c621320f89916)), closes [#935](https://github.com/sabertazimi/lab/issues/935)

### Features

- **dblp:** add DBLP search application ([#936](https://github.com/sabertazimi/lab/issues/936)) ([1faf657](https://github.com/sabertazimi/lab/commit/1faf657f95c5ed766ee0d82caa7baa1b1ef0845f))
- **portfolio:** add Rust notes to portfolio ([dc7b574](https://github.com/sabertazimi/lab/commit/dc7b57485799234a7a3acb80118de87d7841a5f7))

### BREAKING CHANGES

- add Rust workspace to monorepo root, modifies CI workflow and project structure

* Add root Cargo workspace configuration with rustfmt and mdbook setup
* Add basis crate with git, list/stack, and time utility modules
* Add exercism hello-world exercise
* Add rustlings exercises covering variables, functions, enums, structs, collections, strings, modules, macros, move_semantics, generics, option, error_handling, traits, tests, threads, standard_library_types, conversions, advanced_errors
* Add comprehensive rust documentation notes
* Update CI workflow with rust checks
* Update gitignore for rust build artifacts

- ci(vercel): add build script

- ci(vercel): setup mdbook

- refactor: remove vercel deployment and simplify base path config

* Remove vercel.json and all VERCEL environment detection
* Simplify base path to '/' for portfolio (root) and '/{package}/' for sub-packages
* Add CNAME for GitHub Pages custom domain
* Clean up post-build.js by removing vercel-specific normalizeSubDir logic

Co-authored-by: Cursor <cursoragent@cursor.com>

# [2.5.0](https://github.com/sabertazimi/lab/compare/v2.4.0...v2.5.0) (2025-12-23)

### Features

- **build:** add Vercel deployment support with centralized post-buil… ([#921](https://github.com/sabertazimi/lab/issues/921)) ([1a2bbe5](https://github.com/sabertazimi/lab/commit/1a2bbe5dfbe0c36d18ad2c2d24343a332fe5e61f))

### Performance Improvements

- [ImgBot] optimize images ([#923](https://github.com/sabertazimi/lab/issues/923)) ([b5a6a56](https://github.com/sabertazimi/lab/commit/b5a6a56d9543b897a669f8a4f9a23cf2af5bdfd8))

# [2.4.0](https://github.com/sabertazimi/lab/compare/v2.3.0...v2.4.0) (2025-12-21)

### Bug Fixes

- **deps:** update dependencies (non-major) ([#914](https://github.com/sabertazimi/lab/issues/914)) ([5cf2bd4](https://github.com/sabertazimi/lab/commit/5cf2bd48ed243f1e590a320bd8af730bebe629ed))

# [2.3.0](https://github.com/sabertazimi/lab/compare/v2.2.0...v2.3.0) (2025-12-15)

**Note:** Version bump only for package @lab/lab

# [2.2.0](https://github.com/sabertazimi/lab/compare/v2.1.0...v2.2.0) (2025-12-12)

**Note:** Version bump only for package @lab/lab

# [2.1.0](https://github.com/sabertazimi/lab/compare/v2.0.0...v2.1.0) (2025-12-10)

### Bug Fixes

- **deps:** update dependencies (non-major) ([#870](https://github.com/sabertazimi/lab/issues/870)) ([f3d83b1](https://github.com/sabertazimi/lab/commit/f3d83b1804abe28ce0053a20df8111ccdd9be45b))

### Performance Improvements

- [ImgBot] optimize images ([#868](https://github.com/sabertazimi/lab/issues/868)) ([c5cd126](https://github.com/sabertazimi/lab/commit/c5cd126855ed1760ba0af55d0d66a3eb493e64a2))

# [2.0.0](https://github.com/sabertazimi/lab/compare/v1.10.0...v2.0.0) (2025-12-04)

### Bug Fixes

- **portfolio:** adjust padding for projects grid ([25b4007](https://github.com/sabertazimi/lab/commit/25b40076a75f3c3a9aba014f2466effe3fe69523))

- feat!(web): add portfolio index page (#866) ([d837d8b](https://github.com/sabertazimi/lab/commit/d837d8b356938ac8157b67e48a7a3326c8278522)), closes [#866](https://github.com/sabertazimi/lab/issues/866)

### Features

- **portfolio:** implement projects portfolio grid ([#867](https://github.com/sabertazimi/lab/issues/867)) ([434ce64](https://github.com/sabertazimi/lab/commit/434ce6410529fda51909803fcd5bb090118b3d75))

### BREAKING CHANGES

- - style: format code
