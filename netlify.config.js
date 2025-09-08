// Configuración para Netlify
module.exports = {
  // Configuración de construcción
  build: {
    publish: "dist",
    command: "npm run netlify-build"
  },
  
  // Configuración de variables de entorno
  env: {
    GEMINI_API_KEY: process.env.GEMINI_API_KEY || "AIzaSyAoP-u67inWAmbB43wO-6G2Bgw3XskPfq8"
  },
  
  // Configuración de plugins
  plugins: [
    // Plugin para manejar SPA
    {
      package: '@netlify/plugin-nextjs',
      config: {
        // Configuración específica para SPA
        framework: "vite"
      }
    }
  ],
  
  // Configuración de funciones
  functions: {
    directory: "netlify/functions"
  },
  
  // Configuración de redirecciones
  redirects: [
    {
      from: "/*",
      to: "/index.html",
      status: 200
    }
  ],
  
  // Configuración de encabezados
  headers: [
    {
      for: "/sw.js",
      values: {
        "Cache-Control": "max-age=0, no-cache, no-store, must-revalidate"
      }
    },
    {
      for: "/manifest.json",
      values: {
        "Content-Type": "application/manifest+json"
      }
    }
  ]
};