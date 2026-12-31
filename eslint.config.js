// ESLint flat config: recommended rules for browser modules (src/js), the classic head script and Node tools.
import js from '@eslint/js';
import globals from 'globals';

export default [
  js.configs.recommended,
  {
    files: ['src/js/**/*.js'],
    languageOptions: { ecmaVersion: 2022, sourceType: 'module', globals: { ...globals.browser } },
    rules: {
      'no-var': 'error',
      'prefer-const': 'error',
      eqeqeq: ['error', 'always'],
      'no-unused-vars': ['error', { args: 'none' }],
      'no-restricted-syntax': [
        'error',
        {
          selector: "AssignmentExpression[left.property.name='innerHTML']",
          message: 'Build DOM with html`…` from core/dom.js, which escapes values.',
        },
        {
          selector: "CallExpression[callee.property.name='insertAdjacentHTML']",
          message: 'Build DOM with html`…` from core/dom.js, which escapes values.',
        },
      ],
    },
  },
  {
    files: ['src/js/core/dom.js'],
    rules: { 'no-restricted-syntax': 'off' }, // the one place that parses markup, with every value escaped
  },
  {
    files: ['src/js/ombri-settings.js'],
    languageOptions: { ecmaVersion: 2022, sourceType: 'script', globals: { ...globals.browser } },
  },
  {
    files: ['tools/**/*.mjs', 'eslint.config.js'],
    languageOptions: { ecmaVersion: 2022, sourceType: 'module', globals: { ...globals.node } },
  },
  {
    files: ['tools/responsive.mjs', 'tools/visual.mjs', 'tools/browsers.mjs', 'tools/screenshots.mjs'], // parts of them run inside the page under test
    languageOptions: { globals: { ...globals.node, ...globals.browser } },
  },
  {
    // the page checks: Node scripts whose evaluate() callbacks run inside the page under test
    files: ['tools/checks/**/*.cjs'],
    languageOptions: {
      ecmaVersion: 2022,
      sourceType: 'commonjs',
      globals: { ...globals.node, ...globals.browser, Ombri: 'readonly' },
    },
  },
];
