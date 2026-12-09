export default [
  {
    files: ['src/**/*.js'],
    languageOptions: {
      ecmaVersion: 2020,
      globals: {
        document: 'readonly',
        String: 'readonly',
      },
      sourceType: 'module',
    },
    rules: {
      'no-console': 'error',
      'no-undef': 'error',
      'no-unused-vars': 'error',
      'prefer-const': 'error',
    },
  },
];
