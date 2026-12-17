import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig, loadEnv } from 'vite';

import { aiProxy } from './server/ai-proxy';

// Relative base so the built app works from any static sub-path.
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  // The /api/ai proxy reads provider keys from process.env; let a local .env supply them (server side only).
  for (const [key, value] of Object.entries(env)) process.env[key] ??= value;
  return {
    base: './',
    // The licence key is the one value of the sample's .env that reaches the browser; provider keys stay server side.
    envPrefix: ['VITE_', 'SYNCFUSION_LICENSE_'],
    server: { host: '0.0.0.0', allowedHosts: true, fs: { allow: [process.cwd()] } },
    preview: { host: '0.0.0.0', allowedHosts: true },
    plugins: [aiProxy()],
    resolve: {
      // Order matters: the "/ui" entry must come before the package root.
      alias: [
        {
          find: /^@syncfusion\/(ej2-(?:base|buttons|notifications|splitbuttons|dropdowns|inputs|popups|navigations|lists))$/,
          replacement: resolve(process.cwd(), 'node_modules/@syncfusion/$1')
        },
        {
          find: /^node:(fs|dns|net|path|http|https)$/,
          replacement: fileURLToPath(new URL('./src/shims/node-server-only.ts', import.meta.url))
        },
        {
          find: /^node:async_hooks$/,
          replacement: fileURLToPath(new URL('./src/shims/node-async-hooks.ts', import.meta.url))
        },
        { find: /^node:crypto$/, replacement: fileURLToPath(new URL('./src/shims/node-crypto.ts', import.meta.url)) }
      ]
    }
  };
});
