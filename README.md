# 🤖 Chat con OpenAI API - Ejemplo Mínimo

Este es un proyecto educativo que demuestra cómo implementar un chat básico utilizando la API de OpenAI con Node.js. Es un ejemplo mínimo y funcional perfecto para aprender los fundamentos de integración con OpenAI.

## 📋 ¿Qué hace esta aplicación?

Esta aplicación es un ejemplo simple que:

- Se conecta a la API de OpenAI usando el cliente oficial
- Envía un mensaje predefinido solicitando un cuento corto para dormir sobre un unicornio
- Recibe y muestra la respuesta generada por GPT-3.5-turbo
- Maneja errores comunes y proporciona instrucciones claras para solucionarlos

## 🚀 Instalación y Uso

### Prerrequisitos

- Node.js instalado en tu sistema
- Una clave API de OpenAI (obtén una en [OpenAI Platform](https://platform.openai.com/api-keys))

### Pasos para ejecutar

1. **Clona o descarga este repositorio**
   ```bash
   git clone https://github.com/sergiecode/javascript-chat-usando-open-ai-minimo.git
   cd javascript-chat-usando-open-ai-minimo
   ```

2. **Instala las dependencias**
   ```bash
   npm install
   ```

3. **Configura tu clave API**
   
   Opción A - Variable de entorno (recomendado):
   ```bash
   # Windows PowerShell
   $env:OPENAI_API_KEY="tu-clave-api-aquí"
   
   # Windows CMD
   set OPENAI_API_KEY=tu-clave-api-aquí
   
   # Linux/Mac
   export OPENAI_API_KEY="tu-clave-api-aquí"
   ```
   
   Opción B - Archivo .env:
   ```
   OPENAI_API_KEY=tu-clave-api-aquí
   ```
   
   Opción C - Directamente en el código (no recomendado para producción):
   ```javascript
   const client = new OpenAI({
     apiKey: 'tu-clave-api-aquí'
   });
   ```

4. **Ejecuta la aplicación**
   ```bash
   npm start
   ```

## 📁 Estructura del Proyecto

```
📦 openAI-api-test
├── 📄 openAI-api-test.js    # Archivo principal con la lógica del chat
├── 📄 package.json         # Dependencias y scripts del proyecto
└── 📄 README.md           # Este archivo
```

## 🛠️ Tecnologías Utilizadas

- **Node.js**: Entorno de ejecución de JavaScript
- **OpenAI API**: Para generar respuestas usando GPT-3.5-turbo
- **dotenv**: Para manejar variables de entorno
- **ES Modules**: Sintaxis moderna de JavaScript

## 🎯 Propósito Educativo

Este proyecto fue creado con fines educativos para enseñar:

- Cómo integrar la API de OpenAI en proyectos JavaScript
- Manejo básico de APIs y clientes HTTP
- Uso de variables de entorno para credenciales
- Manejo de errores en aplicaciones Node.js
- Configuración básica de proyectos con npm

## ⚠️ Consideraciones Importantes

- **Seguridad**: Nunca hardcodees tu clave API en el código que subes a repositorios públicos
- **Costos**: Cada llamada a la API tiene un costo, revisa los precios en OpenAI
- **Límites**: Ten en cuenta los límites de rate limiting de la API

## 🎓 Recursos de Aprendizaje

¿Te gustó este proyecto? ¡Aprende más programación en mis redes sociales!

- 📽️ **YouTube**: https://www.youtube.com/@SergieCode
- 🧑🏼‍💼 **LinkedIn**: https://www.linkedin.com/in/sergiecode/
- 🐙 **GitHub**: https://github.com/sergiecode  
- 📸 **Instagram**: https://www.instagram.com/sergiecode
- 🕊️ **Twitter**: https://twitter.com/sergiecode
- 🧵 **Threads**: https://www.threads.net/@sergiecode
- 🎞️ **TikTok**: https://www.tiktok.com/@sergiecode
- 👤 **Facebook**: https://www.facebook.com/sergiecodeok

⭐ Si este proyecto te ayudó a aprender, ¡no olvides darle una estrella al repositorio!
