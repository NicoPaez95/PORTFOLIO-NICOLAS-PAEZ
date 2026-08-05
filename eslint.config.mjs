// eslint.config.mjs
import js from "@eslint/js";
import globals from "globals";
import { defineConfig } from "eslint/config";

export default defineConfig([
  // 1. Configuración base común
  {
    files: ["**/*.{js,mjs,cjs}"],
    plugins: { js },
    extends: ["js/recommended"]
  },

  // 2. BACKEND (por defecto todos los .js usan CommonJS / require)
  {
    files: ["**/*.js"],
    languageOptions: {
      globals: {
        ...globals.node // Reconoce process, __dirname, require, etc.
      },
      sourceType: "commonjs"
    }
  },

  // 3. FRONTEND (solo las carpetas donde usas import/export y scripts de navegador)
  {
    files: ["public/**/*.js", "frontend/public/**/*.js"],
    languageOptions: {
      globals: {
        ...globals.browser,
        Swiper: "readonly" // Para que no chille por Swiper
      },
      sourceType: "module" // Habilita import / export solo aquí
    }
  }
]);