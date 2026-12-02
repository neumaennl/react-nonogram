import { defineConfig, mergeConfig } from 'vitest/config';
import viteConfig from './vite.config';

export default mergeConfig(
  viteConfig,
  defineConfig({
    test: {
      globals: true,
      projects: [
        {
          extends: true,
          test: {
            name: 'app',
            include: ['src/**/*.{test,spec}.{ts,tsx}'],
            environment: 'jsdom',
            setupFiles: './src/setupTests.ts',
            css: {
              modules: {
                classNameStrategy: 'non-scoped',
              },
            },
          },
        },
        {
          // The scripts that keep the Node version in line run in Node, not in the browser.
          test: {
            name: 'scripts',
            include: ['scripts/**/*.test.ts'],
            environment: 'node',
            globals: true,
          },
        },
      ],
    },
  }),
);
