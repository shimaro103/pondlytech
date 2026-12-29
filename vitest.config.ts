import { defineConfig } from 'vitest/config';
import type { Plugin } from 'vite';

/**
 * `src/lib/posts.ts` resolves its content through two module-level
 * `import.meta.glob(...)` calls pointing at the real repo content. In tests we
 * want to inject fixtures instead, so this `pre` plugin rewrites those two glob
 * calls into reads from `globalThis.__POSTS_FIXTURES__` *before* Vite's own
 * `vite:import-glob` plugin expands them.
 *
 * The rewritten code reads the global at module evaluation time, so a test can
 * set the fixture, call `vi.resetModules()` and dynamically import the module
 * again to get a fresh evaluation.
 */
const postsFixturePlugin: Plugin = {
  name: 'posts-fixtures',
  enforce: 'pre',
  transform(code, id) {
    const cleanId = id.split('?')[0].replace(/\\/g, '/');
    if (!cleanId.endsWith('/src/lib/posts.ts')) return null;

    const rewritten = code
      .replace(
        /import\.meta\.glob\([^)]*'\/src\/content\/posts\/\*\/\*\/index\.yaml'[^)]*\)/,
        '(globalThis.__POSTS_FIXTURES__?.yaml ?? {})',
      )
      .replace(
        /import\.meta\.glob\([^)]*'\/src\/content\/posts\/\*\/\*\/body\.mdx'[^)]*\)/,
        '(globalThis.__POSTS_FIXTURES__?.body ?? {})',
      );

    return { code: rewritten, map: null };
  },
};

export default defineConfig({
  plugins: [postsFixturePlugin],
  test: {
    environment: 'node',
    include: ['src/**/*.test.ts'],
  },
});
