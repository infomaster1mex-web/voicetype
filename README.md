# VoiceType — Dictado por Voz en Tiempo Real para Windows

Aplicación de escritorio que usa la **Web Speech API de Google** (vía Chromium/Electron)
para transcribir voz a texto en tiempo real. Funciona como ventana flotante que puedes
usar mientras trabajas en cualquier otra aplicación.

---

## Instalación rápida

### Requisitos
- **Node.js** v18+ → https://nodejs.org
- **Windows** 10/11
- **Conexión a internet** (la Web Speech API de Google procesa en la nube)

### Pasos

```bash
# 1. Abrir terminal en la carpeta del proyecto
cd voicetype

# 2. Instalar dependencias
npm install

# 3. Ejecutar la app
npm start
```

---

## Generar ejecutable (.exe)

```bash
# Portable (un solo .exe, sin instalación)
npm run build

# Instalador NSIS
npm run build-installer
```

El ejecutable se genera en la carpeta `dist/`.

> **Nota:** Para un icono personalizado, coloca un archivo `icon.ico` (256x256) 
> en la raíz del proyecto antes de compilar.

---

## Uso

| Acción | Cómo |
|---|---|
| **Iniciar/Detener dictado** | Clic en botón "Dictar" o atajo `Ctrl+Shift+D` |
| **Copiar texto** | Botón "Copiar" o activa "Auto-copiar" |
| **Cambiar idioma** | Selector de idioma (Español MX por defecto) |
| **Limpiar texto** | Botón "Limpiar" |
| **Minimizar al tray** | Cerrar ventana (queda en la bandeja del sistema) |

### Opciones

- **Continuo**: Mantiene la grabación activa sin detenerse
- **Auto-copiar**: Copia al portapapeles automáticamente cada vez que detecta texto
- **Puntuación por voz**: Di "punto", "coma", "nueva línea", etc. y se insertan como caracteres
- **Siempre encima**: La ventana queda sobre las demás apps

### Comandos de puntuación por voz

| Dices... | Se inserta |
|---|---|
| "punto" | `.` |
| "coma" | `,` |
| "interrogación" | `?` |
| "exclamación" | `!` |
| "dos puntos" | `:` |
| "punto y coma" | `;` |
| "puntos suspensivos" | `...` |
| "nueva línea" / "enter" | salto de línea |
| "nuevo párrafo" | doble salto de línea |

---

## Atajo global

`Ctrl+Shift+D` — Inicia/detiene el dictado desde cualquier aplicación.
Si la ventana está oculta, se muestra automáticamente.

---

## Estructura del proyecto

```
voicetype/
├── main.js        # Proceso principal de Electron (ventana, tray, atajos)
├── preload.js     # Bridge seguro entre renderer y main
├── index.html     # UI + lógica de Web Speech API
├── package.json   # Config del proyecto y scripts de build
└── icon.ico       # (opcional) Icono de la app
```

---

## Solución de problemas

**"No detecta mi voz"**
- Verifica que tu micrófono esté seleccionado como dispositivo de entrada en Windows
- Revisa que no esté muteado en la configuración de sonido
- La Web Speech API requiere internet activo

**"Se detiene solo"**
- Activa la opción "Continuo" — esto reinicia automáticamente el reconocimiento
- Google corta la conexión después de ~60s de silencio, pero el modo continuo lo reinicia

**"No reconoce bien mi acento"**
- Prueba con otro idioma/región (ej: Español ES vs Español MX)
- Habla claro y a velocidad moderada
- Reduce el ruido de fondo
