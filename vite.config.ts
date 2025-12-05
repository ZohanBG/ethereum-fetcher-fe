import path from "path"
import tailwindcss from "@tailwindcss/vite"
import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const devPort = parseInt(env.VITE_DEV_PORT || '5173', 10);
  const apiUrl = env.VITE_API_BASE_URL || 'http://localhost:3333';

  return {
    plugins: [react(), tailwindcss()],
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "./src"),
      },
    },
    server: {
      port: devPort,
      proxy: {
        '/auth': {
          target: apiUrl,
          changeOrigin: true,
        },
        '/lime': {
          target: apiUrl,
          changeOrigin: true,
        },
      },
    },
  };
});