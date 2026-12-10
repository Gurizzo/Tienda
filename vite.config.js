import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Configuración de Vite (reemplaza a Create React App).
// El puerto 3000 y la carpeta build/ son los mismos que usaba CRA.
export default defineConfig({
  plugins: [react()],
  server: { port: 3000 },
  preview: { port: 3000 },
  build: { outDir: 'build' },
});
