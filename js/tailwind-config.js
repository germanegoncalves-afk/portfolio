/* ========================================================================= */
/* CONFIGURACIÓN DE TAILWIND CSS (CDN)                                       */
/* Define las familias tipográficas y tokens de color usados en index.html.  */
/* Debe cargarse inmediatamente después del script de Tailwind CDN.          */
/* ========================================================================= */

tailwind.config = {
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "-apple-system", "BlinkMacSystemFont", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
        hand: ["Caveat", "cursive"],
      },
      colors: {
        canvas: "#F6F6F6",
        ink: "#111111",
        muted: "#666666",
        hairline: "#E5E7EB",
        coffee: "#F5F5F5",
      },
    },
  },
};
