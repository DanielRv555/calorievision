// Configuración específica de Vite para Netlify
import { defineConfig, loadEnv } from 'vite';
import path from 'path';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => {
  // Cargar variables de entorno según el modo
  const env = loadEnv(mode, '.', '');
  
  return {
    // Configuración de la base URL para producción
    base: './',
    // Plugins necesarios
    plugins: [react()],
    
    // Definir variables de entorno para el cliente
    define: {
      'process.env.GEMINI_API_KEY': JSON.stringify(env.GEMINI_API_KEY || 'AIzaSyAoP-u67inWAmbB43wO-6G2Bgw3XskPfq8'),
      'process.env.API_KEY': JSON.stringify(env.GEMINI_API_KEY || 'AIzaSyAoP-u67inWAmbB43wO-6G2Bgw3XskPfq8'),
      'process.env.NETLIFY': JSON.stringify(true)
    },
    
    // Configuración de resolución de rutas
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      }
    },
    
    // Configuración específica para la construcción
    build: {
      // Directorio de salida
      outDir: 'dist',
      
      // Directorio de activos
      assetsDir: 'assets',
      
      // Asegurar que los archivos públicos se copien
      copyPublicDir: true,
      
      // Optimizaciones para producción
      minify: true,
      
      // Configuración para asegurar que los archivos TypeScript se compilen correctamente
      sourcemap: true,
      
      // Configuración para manejar correctamente los tipos MIME
      manifest: true,
      
      // Configuración de Rollup
      rollupOptions: {
        output: {
          // Separar dependencias en chunks
          manualChunks: (id) => {
            if (id.includes('node_modules')) {
              if (id.includes('react')) {
                return 'vendor-react';
              }
              return 'vendor';
            }
          },
          // Asegurar que los nombres de archivos sean consistentes
          entryFileNames: 'assets/[name]-[hash].js',
          chunkFileNames: 'assets/[name]-[hash].js',
          assetFileNames: 'assets/[name]-[hash].[ext]'
        }
      }
    },
    
    // Configuración del servidor de desarrollo
    server: {
      port: 5173,
      strictPort: true,
      host: true
    },
    
    // Configuración de vista previa
    preview: {
      port: 8080,
      strictPort: true
    }
  };
});