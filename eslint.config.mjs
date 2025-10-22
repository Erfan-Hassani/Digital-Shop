import { dirname } from 'path';
import { fileURLToPath } from 'url';
import { FlatCompat } from '@eslint/eslintrc';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const compat = new FlatCompat({
  baseDirectory: __dirname,
});

const eslintConfig = [
  ...compat.extends('next/core-web-vitals', 'next/typescript'),
  {
    ignores: [
      'node_modules/**',
      '.next/**',
      'out/**',
      'build/**',
      'next-env.d.ts',
    ],
    rules: {
      // 🔹 محدودیت‌های رایج که آزاردهنده‌ان
      'no-console': 'off', // اجازه استفاده از console.log
      'no-unused-vars': 'warn', // فقط هشدار بده، ارور نه
      'react/prop-types': 'off', // برای TypeScript نیازی نیست
      'react/no-unescaped-entities': 'off',
      '@next/next/no-img-element': 'off',
      'react/jsx-key': 'warn',
      'react/react-in-jsx-scope': 'off',
      'no-empty-function': 'warn',
      'no-debugger': 'warn',
      'no-undef': 'warn',
      // 🔹 کمی آزادی در فرمت‌بندی
      'semi': ['warn', 'always'],
      'quotes': ['warn', 'single'],
      'indent': ['warn', 2],
    },
  },
];

export default eslintConfig;
