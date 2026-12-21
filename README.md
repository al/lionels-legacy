# Lionel's Legacy

## Developers

### Setup

[mise](https://mise.jdx.dev/) manages the tools the project depends on, such as [Node](https://nodejs.org) and [pnpm](https://pnpm.io/). Their versions are pinned in [.tool-versions](.tool-versions), which is the only place a version is pinned. Install mise and activate it in your shell, as its [getting started guide](https://mise.jdx.dev/getting-started.html) describes. Then install the pinned tools:

```sh
mise install
```

Install the Node dependencies:

```sh
pnpm install
```

pnpm runs no install script that [pnpm-workspace.yaml](pnpm-workspace.yaml) does not allow by name. Puppeteer's, which downloads the Chromium used to prerender pages, is allowed.

Register the shared Git configuration file ([.gitconfig](.gitconfig)), once per clone:

```sh
git config --local include.path ../.gitconfig
```

It sets the commit message template, and enables a personal `.gitignore.local` file, which is not version controlled.

#### Environment

Ensure that any essential environment variables are defined (consult [.env.development](.env.development)).

For sensitive environment variables or ones that should otherwise not be committed, use a `.local` file, e.g. `.env.development.local`.

When adding a dependency upon a new environment variable, be sure to update the [.env.development](.env.development) and [.env.production](.env.production) files in order to document it.

Any environment variable whose name is prefixed with `VITE_` will be exposed to the Vite processed code.

### Tasks

The commands that people, Git hooks and CI all need are [mise tasks](https://mise.jdx.dev/tasks/), defined in [mise.toml](mise.toml). A task runs with the pinned tools on `PATH`, whether or not mise is activated in your shell. List them with:

```sh
mise tasks
```

```sh
mise run dev      # Serve the site for development, with hot reloading.
mise run build    # Build, minify and prerender the site for production, into dist/.
mise run preview  # Build the site for production and serve it locally.
```

### Deploy (to [GitHub Pages](https://pages.github.com/))

Push to the `main` branch to trigger a deployment to GitHub Pages via a [GitHub Actions workflow](.github/workflows/deploy.yml). It can also be run by hand from the Actions tab, for any branch, tag or commit.

### Linting

```sh
mise run lint      # Check.
mise run lint:fix  # Fix what can be fixed automatically.
```

Each linter is also a task of its own, such as `mise run lint:js` or `mise run lint:css:fix`:

- JavaScript, Vue, JSON, Markdown and YAML are linted by [ESLint](https://eslint.org/) (`lint:js`).
- CSS, including the styles in Vue components, is linted by [Stylelint](https://stylelint.io/) (`lint:css`).
- Formatting is checked by [Prettier](https://prettier.io/) (`lint:format`).
- Spelling is checked by [CSpell](https://cspell.org/) (`lint:spelling`). It cannot fix anything by itself, but `mise run spelling:ignore` launches an [interactive script](sbin/cspell-i) that adds unrecognised words to the list of `ignoreWords` in [cspell.config.yaml](cspell.config.yaml).

### Commits

Commit messages must conform to the [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/) specification, which [commitlint](https://commitlint.js.org/) enforces. The permitted types are defined in [.commitlintrc.yaml](.commitlintrc.yaml) and explained in the commit message template, [.gitmessage](.gitmessage).

Branch names are checked by [branch-name-lint](https://github.com/barzik/branch-name-lint) (actually [a fork](https://github.com/al/branch-name-lint/tree/integration/error-handling-issues) that we currently maintain). See [.branch-name-lint.json](.branch-name-lint.json) for details.

### Git Hooks

Git hooks are managed by [Husky](https://typicode.github.io/husky/), and installed by `pnpm install`. [lint-staged](https://github.com/lint-staged/lint-staged) ensures that pre-commit checks (linting, formatting, and spell checking) are only run on staged files. The `commit-msg` hook validates the commit message, and the `pre-push` hook checks the branch name.

## Troubleshooting

### `mise run build` hangs or Chromium segfaults during prerendering on OSX

Page prerendering is provided by [vite-plugin-prerender](https://github.com/Rudeus3Greyrat/vite-plugin-prerender), which itself relies upon [puppeteer](https://github.com/puppeteer/puppeteer/).

[puppeteer](https://github.com/puppeteer/puppeteer/) installs x86 versions of Chromium even when running on Apple Silicon/ARM64 chips.

If necessary run:

```sh
node node_modules/puppeteer/install.mjs
```

This should install a suitable version of Chromium, under ~/.cache/puppeteer/chrome/ by default. Verify that it works by launching it, e.g.

```sh
open '~/.cache/puppeteer/chrome/mac_arm-126.0.6478.182/chrome-mac-arm64/Google Chrome for Testing.app'
```

To instruct the build process to use this version of Chromium (or some other one that you have installed manually), set the `PUPPETEER_EXECUTABLE_PATH` variable path.

Use of an environment file is recommended. Remember that even when running locally, the build environment will most likely be set to `production`, so you should create/modify the .env.production.local file.
