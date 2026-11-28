const js = require('@eslint/js');

module.exports = [
  js.configs.recommended,
  {
    files: ['**/*.js'],
    languageOptions: {
      ecmaVersion: 2022,
      sourceType: 'commonjs',
      globals: {
  require: 'readonly', module: 'writable', process: 'readonly',
  console: 'readonly', __dirname: 'readonly',
  fetch: 'readonly', setTimeout: 'readonly', clearTimeout: 'readonly',
  setInterval: 'readonly', clearInterval: 'readonly',
  URL: 'readonly', Buffer: 'readonly'
}
    }
  },
  { ignores: ['node_modules/**', 'public/**'] }
];