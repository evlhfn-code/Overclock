// Only rules that catch real mistakes, no style rules.
import globals from 'globals';
const on = Object.fromEntries(['no-undef', 'no-const-assign', 'no-dupe-keys', 'no-dupe-class-members', 'no-unreachable', 'no-func-assign', 'no-import-assign', 'no-dupe-else-if', 'no-self-assign', 'no-redeclare', 'no-shadow-restricted-names', 'valid-typeof', 'use-isnan', 'no-duplicate-case', 'no-obj-calls', 'no-loss-of-precision', 'no-unsafe-optional-chaining'].map(r => [r, 'error']));
export default [{ files: ['**/*.js'], languageOptions: { ecmaVersion: 2023, sourceType: 'module', globals: { ...globals.browser } }, rules: on }];
