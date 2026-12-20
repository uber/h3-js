/*
 * Copyright 2026 Uber Technologies, Inc.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *         http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */

// Rules carried over from eslint-config-uber-es2015, which does not support
// ESLint 5 or later. Formatting is checked separately by `yarn check-prettier`.
export default [
    {
        languageOptions: {
            sourceType: 'module',
            globals: {
                __dirname: 'readonly',
                __filename: 'readonly',
                require: 'readonly',
                module: 'readonly'
            }
        },
        rules: {
            // Possible problems
            'constructor-super': 'error',
            'no-class-assign': 'error',
            'no-cond-assign': 'error',
            'no-const-assign': 'error',
            'no-constant-condition': 'error',
            'no-control-regex': 'error',
            'no-debugger': 'error',
            'no-dupe-args': 'error',
            'no-dupe-class-members': 'error',
            'no-dupe-keys': 'error',
            'no-duplicate-case': 'error',
            'no-empty-character-class': 'error',
            'no-ex-assign': 'error',
            'no-fallthrough': 'error',
            'no-func-assign': 'error',
            'no-inner-declarations': ['error', 'functions'],
            'no-invalid-regexp': 'error',
            'no-irregular-whitespace': 'error',
            'no-obj-calls': 'error',
            'no-self-compare': 'error',
            'no-sparse-arrays': 'error',
            'no-template-curly-in-string': 'error',
            'no-this-before-super': 'error',
            'no-undef': 'error',
            'no-unreachable': 'error',
            'no-unsafe-finally': 'error',
            'no-unsafe-negation': 'error',
            'no-unused-vars': ['error', {vars: 'all', args: 'none'}],
            'no-use-before-define': ['error', 'nofunc'],
            'use-isnan': 'error',
            'valid-typeof': 'error',

            // Suggestions
            'accessor-pairs': [
                'error',
                {getWithoutSet: true, setWithoutGet: true, enforceForClassMembers: true}
            ],
            'block-scoped-var': 'error',
            camelcase: 'error',
            complexity: ['error', 11],
            'consistent-return': 'error',
            'consistent-this': ['error', 'self'],
            'default-case': 'error',
            'dot-notation': ['error', {allowKeywords: true}],
            eqeqeq: 'error',
            'func-names': 'error',
            'guard-for-in': 'error',
            'max-depth': ['error', 3],
            'max-nested-callbacks': ['error', 3],
            'max-params': ['error', 5],
            'max-statements': ['error', 25],
            'new-cap': ['error', {newIsCap: true, capIsNew: false, properties: true}],
            'no-alert': 'error',
            'no-array-constructor': 'error',
            'no-caller': 'error',
            'no-console': 'error',
            'no-continue': 'error',
            'no-delete-var': 'error',
            'no-div-regex': 'error',
            'no-else-return': 'error',
            'no-empty': 'error',
            'no-eq-null': 'error',
            'no-eval': 'error',
            'no-extend-native': 'error',
            'no-extra-bind': 'error',
            'no-extra-boolean-cast': 'error',
            'no-global-assign': 'error',
            'no-implicit-coercion': 'error',
            'no-implied-eval': 'error',
            'no-inline-comments': 'error',
            'no-invalid-this': 'error',
            'no-iterator': 'error',
            'no-label-var': 'error',
            'no-labels': 'error',
            'no-lone-blocks': 'error',
            'no-lonely-if': 'error',
            'no-loop-func': 'error',
            'no-multi-str': 'error',
            'no-new': 'error',
            'no-new-func': 'error',
            'no-new-wrappers': 'error',
            'no-object-constructor': 'error',
            'no-octal': 'error',
            'no-octal-escape': 'error',
            'no-proto': 'error',
            'no-redeclare': 'error',
            'no-regex-spaces': 'error',
            'no-return-assign': 'error',
            'no-script-url': 'error',
            'no-sequences': 'error',
            'no-shadow': 'error',
            'no-shadow-restricted-names': 'error',
            'no-throw-literal': 'error',
            'no-undef-init': 'error',
            'no-unneeded-ternary': 'error',
            'no-unused-expressions': 'error',
            'no-useless-call': 'error',
            'no-var': 'error',
            'no-void': 'warn',
            'no-with': 'error',
            'object-shorthand': ['error', 'always'],
            'one-var': ['error', 'never'],
            'prefer-const': 'error',
            'prefer-spread': 'error',
            'prefer-template': 'error',
            radix: 'error',
            'require-yield': 'error',
            'sort-vars': 'error',
            strict: ['error', 'global'],
            yoda: ['error', 'never'],

            // Layout (deprecated in ESLint, but not covered by Prettier)
            'linebreak-style': ['error', 'unix'],
            'spaced-comment': ['error', 'always', {exceptions: ['-', '=', '+', '*']}]
        }
    }
];
