import { includeIgnoreFile } from '@eslint/compat'
import eslint from '@eslint/js'
import markdown from '@eslint/markdown'
import eslintConfigPrettier from 'eslint-config-prettier'
import eslintPluginJson from 'eslint-plugin-json'
import eslintPluginVue from 'eslint-plugin-vue'
import eslintPluginYaml from 'eslint-plugin-yml'
import globals from 'globals'
import { existsSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

/**
 * Helper function to process ignore files
 *
 * There seems to be a problem with using `includeIgnoreFile` from @eslint/compat directly in flat
 * config files. The presence of additional properties (specifically `name`) in the response appears
 * to prevent the `ignores` from working. This logic simply strips out all properties other than
 * `ignores`, which seems to work.
 *
 * It also handles the conversion of the supplied argument to an absolute path, and skips a file that
 * does not exist: .gitignore.local is personal, so a fresh clone, CI's included, has none.
 */
const includeIgnoreFileHelper = (file) => {
  const __filename = fileURLToPath(import.meta.url)
  const __dirname = path.dirname(__filename)
  const filePath = path.resolve(__dirname, file)

  if (!existsSync(filePath)) {
    return {}
  }

  const { ignores } = includeIgnoreFile(filePath)

  return { ignores }
}

export default [
  includeIgnoreFileHelper('.gitignore'),
  includeIgnoreFileHelper('.gitignore.local'),
  {
    languageOptions: {
      ecmaVersion: 'latest',
      globals: {
        ...globals.browser,
        ...globals.node,
      },
    },
  },
  eslint.configs.recommended,
  ...eslintPluginVue.configs['flat/recommended'],
  eslintConfigPrettier,
  eslintPluginJson.configs['recommended'],
  ...eslintPluginYaml.configs['flat/recommended'],
  // Lints the code blocks in Markdown files.
  ...markdown.configs.processor,
  {
    files: ['**/*.md/*.js'],
    rules: {
      'import/no-unresolved': 'off',
      'no-console': 'off',
      'no-undef': 'off',
      'no-unused-expressions': 'off',
      'no-unused-vars': 'off',
      'padded-blocks': 'off',
    },
  },
]
