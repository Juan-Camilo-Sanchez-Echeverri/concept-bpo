#!/bin/sh
set -e

echo "▶ Ejecutando seed de base de datos..."
node dist/seed.js

echo "▶ Iniciando servidor..."
exec node dist/app.js
