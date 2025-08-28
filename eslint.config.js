import js from '@eslint/js';
import globals from 'globals';
import react from 'eslint-plugin-react';
import reactRefresh from 'eslint-plugin-react-refresh';
import tseslint from 'typescript-eslint';
import simpleImportSort from 'eslint-plugin-simple-import-sort';
import unusedImports from 'eslint-plugin-unused-imports';
import eslintPluginPrettier from 'eslint-plugin-prettier/recommended';
import pluginQuery from '@tanstack/eslint-plugin-query';

export default tseslint
  .config(
    { ignores: ['dist'] },
    {
      extends: [
        js.configs.recommended,
        ...tseslint.configs.recommended,
        ...pluginQuery.configs['flat/recommended']
      ],
      files: ['**/*.{ts,tsx}'],
      languageOptions: {
        ecmaVersion: 2020,
        globals: globals.browser,
        parserOptions: {
          project: ['./tsconfig.node.json', './tsconfig.app.json'],
          tsconfigRootDir: import.meta.dirname
        }
      },
      plugins: {
        react,
        'react-refresh': reactRefresh,
        'simple-import-sort': simpleImportSort,
        'unused-imports': unusedImports
      },
      rules: {
        'react-refresh/only-export-components': ['warn', { allowConstantExport: true }],
        ...react.configs.recommended.rules,
        ...react.configs['jsx-runtime'].rules,
        'no-multiple-empty-lines': ['warn', { max: 1, maxEOF: 1 }],
        'no-unused-vars': 'off',
        '@typescript-eslint/naming-convention': [
          1,
          {
            selector: 'variable',
            format: ['camelCase', 'UPPER_CASE', 'PascalCase'],
            leadingUnderscore: 'allow'
          }
        ],
        'unused-imports/no-unused-imports': 'error',
        'unused-imports/no-unused-vars': [
          'warn',
          {
            vars: 'all',
            varsIgnorePattern: '^_',
            args: 'after-used',
            argsIgnorePattern: '^_'
          }
        ],
        'simple-import-sort/imports': [
          'warn',
          {
            groups: [
              // Packages. `react` related packages come first.
              ['^react'],
              ['^@mui'],
              ['^@?\\w'],
              // Internal packages.
              ['^(components|api|pages|types|assets|lib|state)(/.*|$)'],
              ['^(assets)(/.*|$)'],
              // Side effect imports.
              ['^\\u0000'],
              // Parent imports. Put `..` last.
              ['^\\.\\.(?!/?$)'],
              ['^\\.\\./?$'],
              // Other relative imports. Put same-folder imports and `.` last.
              ['^\\./(?=.*/)(?!/?$)'],
              ['^\\.(?!/?$)'],
              ['^\\./?$']
            ]
          }
        ],
        'prettier/prettier': [
          'error',
          {
            endOfLine: 'auto'
          }
        ]
      }
    }
  )
  .concat(eslintPluginPrettier);
