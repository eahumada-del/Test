/** @type {import('tailwindcss').Config} */

// Este archivo define todos los tokens de diseño del sistema R3.0 Loan Payment.
// Los valores provienen directamente del archivo Figma: R3.0 - Loan payment

const config = {
  content: ["./**/*.html", "./**/*.js"],
  theme: {
    extend: {

      // ── Colores ───────────────────────────────────────────────
      colors: {
        // Marca / Grises
        "brand-dark":    "#001D3D",   // gray/800  — texto principal, bordes
        "brand-darkest": "#000D1C",   // gray/900  — fondo barra oscura del footer
        "surface":       "#F3F6F9",   // gray/100  — fondo de tarjetas y stepper

        // Texto secundario
        "gray-500": "#64748B",   // subtítulos, fecha
        "gray-400": "#94A3B8",   // chevrons, elementos decorativos

        // Primario (acento azul)
        "primary": "#3956E8",    // Primary/600 — barra de progreso activa

        // Badge verde (On time)
        "emerald-badge":      "#D1FAE5",   // fondo
        "emerald-badge-text": "#064E3B",   // texto

        // Badge rojo (Overdue)
        "red-badge":      "#FEE2E2",   // fondo
        "red-badge-text": "#7F1D1D",   // texto
      },

      // ── Tipografía ────────────────────────────────────────────
      fontFamily: {
        // Fuente del sistema de diseño. Requiere licencia de Greycliff CF.
        // Fallback a sans-serif del sistema si no está instalada.
        "greycliff": ['"Greycliff CF"', '"Greycliff CF Figma 001"', "ui-sans-serif", "system-ui", "sans-serif"],
      },

      fontSize: {
        // Escala tipográfica ATM (pantalla de quiosco)
        "atm-body": ["26px", { lineHeight: "36px", fontWeight: "500" }],  // Body ATM
        "atm-sm":   ["30px", { lineHeight: "36px", fontWeight: "600" }],  // Heading 1
        "atm-base": ["32px", { lineHeight: "36px", fontWeight: "500" }],  // Heading 3 ATM
        "atm-lg":   ["42px", { lineHeight: "44px", fontWeight: "600" }],  // Heading 2 ATM
      },

      // ── Bordes redondeados ────────────────────────────────────
      borderRadius: {
        "4xl": "32px",   // tarjetas (Access card horizontal)
      },

    },
  },
  plugins: [],
};

// Compatibilidad doble: build system (module.exports) y CDN (tailwind.config)
if (typeof module !== "undefined") {
  module.exports = config;
} else {
  tailwind.config = config;
}
