# 💍 Invitación de Boda Online — Agustín & Carla

Invitación de boda digital con formulario RSVP, desplegable como **Google Apps Script Web App** (gratis, sin dominio).

## 📁 Archivos

| Archivo | Descripción |
|---------|------------|
| `Code.gs` | Backend: sirve la página y guarda respuestas en Google Sheets |
| `index.html` | Frontend: invitación completa con formulario RSVP |

## 🚀 Cómo desplegarlo (paso a paso)

### 1. Crear el proyecto en Google Apps Script

1. Ve a [script.google.com](https://script.google.com)
2. Haz clic en **"Nuevo proyecto"**
3. Se abrirá un editor con un archivo `Code.gs` — **reemplaza todo el contenido** con el de tu archivo `Code.gs`

### 2. Añadir el archivo HTML

1. En el editor de Apps Script, haz clic en el icono **"+"** junto a "Archivos" (panel izquierdo)
2. Selecciona **"HTML"**
3. Nómbralo **`index`** (sin extensión, Apps Script la pone automáticamente)
4. **Pega todo el contenido** de tu archivo `index.html`

### 3. Crear la hoja de cálculo

1. En el editor, haz clic en **Ejecutar > `createSpreadsheet`** (selecciona la función en el menú desplegable)
2. La primera vez te pedirá **autorizar permisos** — acepta todo
3. Se creará automáticamente una hoja de Google Sheets llamada **"Boda Agustín & Carla - RSVP"** en tu Google Drive

### 4. Desplegar como Web App

1. Haz clic en **Implementar > Nueva implementación**
2. En "Tipo", selecciona **"Aplicación web"**
3. Configura:
   - **Descripción**: `Invitación de Boda`
   - **Ejecutar como**: `Yo` (tu cuenta)
   - **Quién tiene acceso**: `Cualquier persona`
4. Haz clic en **"Implementar"**
5. **¡Copia la URL!** — Esta es la dirección que compartirás con los invitados

### 5. Conectar el formulario (IMPORTANTE)

1. Copia la URL de la web app del paso anterior
2. Abre el archivo `index.html` en el editor de Apps Script
3. Busca esta línea:
   ```javascript
   const SCRIPT_URL = 'YOUR_GOOGLE_APPS_SCRIPT_URL';
   ```
4. Reemplázala con tu URL:
   ```javascript
   const SCRIPT_URL = 'https://script.google.com/macros/s/TU_ID_AQUI/exec';
   ```
5. Guarda y vuelve a **Implementar > Gestionar implementaciones > ✏️ Editar > Nueva versión > Implementar**

### 6. Personalizar el IBAN

Busca en el HTML esta línea y pon tu IBAN real:
```html
<div class="gift-iban-number" id="ibanNumber">ES00 0000 0000 0000 0000 0000</div>
```

## 📱 Compartir

Una vez desplegado, comparte la URL por:
- **WhatsApp** — pega el enlace en un mensaje
- **Email** — inclúyelo en una invitación por correo
- **QR** — genera un código QR con la URL (puedes usar [qr-code-generator.com](https://www.qr-code-generator.com/))

## 📊 Ver respuestas

Las respuestas se guardan automáticamente en Google Sheets:
1. Abre Google Drive
2. Busca **"Boda Agustín & Carla - RSVP"**
3. Verás todas las confirmaciones con fecha, nombre, acompañantes, alergias, etc.

## ✏️ Modificar la invitación

Si quieres cambiar textos, colores o secciones:
1. Edita el archivo `index.html` en el editor de Apps Script
2. Guarda los cambios
3. Ve a **Implementar > Gestionar implementaciones > ✏️ > Nueva versión > Implementar**

> **Nota**: Cada vez que hagas cambios, debes crear una nueva versión para que se reflejen.
