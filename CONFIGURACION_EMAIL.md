# Configuración del Sistema de Envío de Correos

## Servicio Utilizado: EmailJS

EmailJS es un servicio gratuito que permite enviar correos electrónicos directamente desde el frontend sin necesidad de un servidor backend. Es perfecto para sitios web estáticos como este.

## Pasos para Configurar EmailJS

### 1. Crear una cuenta en EmailJS
1. Ve a [https://www.emailjs.com/](https://www.emailjs.com/)
2. Crea una cuenta gratuita
3. Confirma tu email

### 2. Configurar el servicio de email
1. En el dashboard, ve a **"Email Services"**
2. Haz clic en **"Add New Service"**
3. Selecciona tu proveedor de email (Gmail, Outlook, etc.)
4. Sigue las instrucciones para conectar tu cuenta de email
5. Anota el **Service ID** que se genera

### 3. Crear una plantilla de email
1. Ve a **"Email Templates"**
2. Haz clic en **"Create New Template"**
3. Configura la plantilla con este contenido:

**Subject:** Nueva consulta de {{subject}} - {{from_name}}

**Content:**
```
Has recibido una nueva consulta desde el sitio web.

Datos del cliente:
- Nombre: {{from_name}}
- Email: {{from_email}}
- Teléfono: {{phone}}
- Asunto: {{subject}}

Mensaje:
{{message}}

---
Este mensaje fue enviado desde el formulario de contacto del sitio web.
```

4. Anota el **Template ID** que se genera

### 4. Obtener la clave pública
1. Ve a **"Account"** > **"General"**
2. Copia tu **Public Key**

### 5. Actualizar el código
En el archivo `contacto.html`, reemplaza las siguientes variables:

```javascript
emailjs.init('YOUR_PUBLIC_KEY'); // Reemplazar con tu Public Key
```

```javascript
emailjs.send('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', templateParams)
```

## Ejemplo de configuración completa:

```javascript
// Si tu Public Key es: pk_test_123456789
emailjs.init('pk_test_123456789');

// Si tu Service ID es: service_gmail y Template ID es: template_contact
emailjs.send('service_gmail', 'template_contact', templateParams)
```

## Límites del plan gratuito:
- 200 emails por mes
- Perfecto para un consultorio médico pequeño

## Funcionalidades implementadas:

### ✅ Validación del formulario
- Validación en tiempo real
- Mensajes de error específicos
- Validación de formato de email

### ✅ Estado de carga
- Botón de "Enviando..." durante el proceso
- Indicador visual de progreso

### ✅ Notificaciones
- Mensaje de éxito cuando el email se envía
- Mensaje de error si algo falla
- Alertas con íconos de Bootstrap

### ✅ Seguridad
- Validación del lado cliente
- Protección contra spam básica
- Aceptación de términos y condiciones

### ✅ Experiencia de usuario
- Formulario se limpia después del envío exitoso
- Validación visual con colores verde/rojo
- Responsive y accesible

## Alternativas gratuitas adicionales:

1. **Formspree**: https://formspree.io/ (50 submissions/mes gratis)
2. **Netlify Forms**: Si hosteas en Netlify (100 submissions/mes gratis)
3. **Getform**: https://getform.io/ (50 submissions/mes gratis)

## Personalización adicional:

El sistema está preparado para:
- Autorespuesta al cliente
- Guardado en base de datos (si se agrega backend)
- Integración con CRM
- Notificaciones por WhatsApp
- Analytics de formularios

## Soporte técnico:
Para cualquier problema con la configuración, revisar:
1. Consola del navegador para errores
2. Dashboard de EmailJS para estadísticas
3. Configuración del servicio de email
