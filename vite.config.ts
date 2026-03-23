import { defineConfig } from 'vite-plus';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  fmt: {
    singleQuote: true,
  },
  lint: {
    categories: {
      correctness: 'error',
      suspicious: 'warn',
      complexity: 'off',
      style: 'warn',
      perf: 'warn',
    },
    plugins: {
      react: true,
      typescript: true,
    },
    rules: {
      'eslint/no-unused-vars': 'error',
      'react/jsx-key': 'error',
      'react/no-unstable-nested-components': 'warn',
      'react/only-export-components': 'warn',
      'typescript/no-explicit-any': 'error',
    },
    ignorePatterns: ['dist/**', 'node_modules/**'],
    options: {
      typeAware: true,
      typeCheck: true,
    },
  },
  server: {
    port: 5173,
  },
  build: {
    outDir: 'dist',
  },
});
