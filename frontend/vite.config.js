import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import tailwindcss from "@tailwindcss/vite";
import { version } from "./package.json";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  define: {
    __APP_VERSION__: JSON.stringify(version),
  },
  server: {
    // O schedule.json vive na raiz do repositório, fora de frontend/, porque
    // é partilhado com a função em api/. O build resolve-o na mesma; isto é
    // só para o servidor de desenvolvimento o poder servir.
    fs: { allow: [".."] },
  },
});
