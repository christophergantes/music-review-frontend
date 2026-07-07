//  @ts-check

/** @type {import('prettier').Config} */
const config = {
  semi: false,
  singleQuote: true,
  trailingComma: 'all',

  plugins: ['@ianvs/prettier-plugin-sort-imports'],
  importOrder: [
    '^(react$)|^(react-dom$)',
    '^@tanstack/(.*)$',
    '<THIRD_PARTY_MODULES>',
    '',
    '^@/components/(.*)$',
    '^@/hooks/(.*)$',
    '^@/utils/(.*)$',
    '^@/(.*)$',
    '',
    '<TYPES>',
    '<TYPES>^[./]',
    '',
    '^[./]',
    '',
    '^\\./(?!.*\\.css$)[^/]*$',
    '\\.css$',
  ],
  importOrderParserPlugins: ['typescript', 'jsx', 'decorators-legacy'],
  importOrderTypeScriptVersion: '5.0.0',
  importOrderCaseSensitive: false,
}

export default config
