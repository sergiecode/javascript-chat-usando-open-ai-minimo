import 'dotenv/config';
import OpenAI from "openai";

// Inicializa el cliente de OpenAI con la clave API
// Puedes establecer la variable de entorno OPENAI_API_KEY o pasarla directamente
const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || 'tu-clave-api-aquí'
});

try {
  const response = await client.chat.completions.create({
    model: "gpt-3.5-turbo", // Usando un nombre de modelo válido
    messages: [
      {
        role: "user",
        content: "Escribe un cuento corto para dormir sobre un unicornio."
      }
    ],
    max_tokens: 150
  });

  console.log(response.choices[0].message.content);
  // Salida esperada: Un cuento corto para dormir sobre un unicornio.
} catch (error) {
  console.error("Error:", error.message);
  if (error.message.includes('Missing credentials')) {
    console.log("\nPara solucionar este error:");
    console.log("1. Obtén una clave API en https://platform.openai.com/api-keys");
    console.log("2. Establécela como variable de entorno: $env:OPENAI_API_KEY='tu-clave-aquí'");
    console.log("3. O reemplaza 'tu-clave-api-aquí' en el código por tu clave API real");
  }
}