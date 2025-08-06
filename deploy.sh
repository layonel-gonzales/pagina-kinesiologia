#!/bin/bash
# Script para deployment en GitHub Pages

echo "🚀 Preparando deployment para GitHub Pages..."

# Configurar Git (si es necesario)
# git config --global user.name "Tu Nombre"
# git config --global user.email "tu@email.com"

echo "📁 Añadiendo archivos al repositorio..."
git add .

echo "💾 Creando commit..."
git commit -m "Deploy: Sitio web Dr. Diego Martínez v1.4.0

- ✅ PWA completamente funcional
- ✅ Service Worker optimizado para GitHub Pages
- ✅ Sistema de seguridad implementado
- ✅ Diseño responsivo Bootstrap 5.3
- ✅ Todos los recursos localizados
- ✅ Formulario de contacto con EmailJS
- ✅ Google Maps integrado
- ✅ Optimizado para rendimiento
"

echo "🌐 Subiendo a GitHub..."
git push origin main

echo "✅ ¡Deployment completado!"
echo "Tu sitio estará disponible en:"
echo "https://TU_USUARIO.github.io/dr-diego-martinez/"
echo ""
echo "📝 Notas:"
echo "- GitHub Pages puede tomar 5-10 minutos en activarse"
echo "- Asegúrate de activar GitHub Pages en Settings → Pages"
echo "- Cambia 'TU_USUARIO' por tu nombre de usuario real"
