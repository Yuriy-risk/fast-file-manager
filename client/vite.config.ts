import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePluginNode } from 'vite-plugin-node';

export default defineConfig({
  plugins: [
    react(),
    ...VitePluginNode({
      adapter: 'express',
      appPath: './server/app.ts', // путь к серверу относительно корня проекта
      exportName: 'app',
      tsCompiler: 'esbuild',
    }),
  ],
});