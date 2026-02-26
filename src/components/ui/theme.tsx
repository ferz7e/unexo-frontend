import { createSystem, defaultConfig } from "@chakra-ui/react";

export const system = createSystem(defaultConfig, {
  theme: {
    tokens: {
      fonts: {
        // La fuente elegante para los títulos
        heading: { value: "'Cormorant Garamond', serif" },
        // Poppins para el cuerpo de texto y elementos mono (si prefieres usarla en ambos)
        body: { value: "'Poppins', sans-serif" },
        mono: { value: "'Poppins', sans-serif" },
      },
    },
  },
});
