# Comandos para Deployment en GitHub Pages

## 1. Inicializar repositorio Git
git init
git add .
git commit -m "Initial commit - Sitio web Dr. Diego Martínez"

## 2. Conectar con GitHub (reemplaza TU_USUARIO por tu username)
git remote add origin https://github.com/TU_USUARIO/dr-diego-martinez.git
git branch -M main
git push -u origin main

## 3. Activar GitHub Pages
# Ve a: https://github.com/TU_USUARIO/dr-diego-martinez/settings/pages
# Selecciona: Deploy from a branch
# Branch: main
# Folder: / (root)

## 4. Para actualizaciones futuras
git add .
git commit -m "Update: descripción de cambios"
git push

## 5. Tu sitio estará disponible en:
# https://TU_USUARIO.github.io/dr-diego-martinez/

## Notas Importantes:
# - GitHub Pages puede tomar 5-10 minutos en activarse por primera vez
# - El sitio se actualiza automáticamente con cada push a main
# - Asegúrate de tener un repositorio público para GitHub Pages gratuito
# - Para dominios personalizados, configura CNAME en Settings → Pages
