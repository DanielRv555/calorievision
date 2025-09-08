#!/bin/bash

# Script de construcción para Netlify
echo "Iniciando proceso de construcción para Netlify..."

# Asegurar que las variables de entorno estén disponibles
echo "Configurando variables de entorno..."

# Instalar dependencias
echo "Instalando dependencias..."
npm install

# Construir el proyecto
echo "Construyendo el proyecto..."
npm run build

# Copiar archivos necesarios para PWA al directorio de salida
echo "Copiando archivos para PWA..."
cp public/_redirects dist/

# Verificar que los archivos críticos existan en el directorio de salida
echo "Verificando archivos críticos..."
ls -la dist/

echo "Construcción completada con éxito!"