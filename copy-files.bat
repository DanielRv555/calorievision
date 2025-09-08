@echo off
echo Copiando archivos necesarios a la carpeta dist...
if not exist dist mkdir dist
copy public\_redirects dist\
copy public\manifest.json dist\
copy public\sw.js dist\