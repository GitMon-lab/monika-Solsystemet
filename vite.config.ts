import { defineConfig } from "vitest/config"; // defineConfig ger oss typstöd och autocomplete i inställningarna
import react from "@vitejs/plugin-react"; // gör att Vite förstår JSX/TSX

// Vite bygger appen, Vitest kör testerna. Samma fil styr båda.
export default defineConfig({
  plugins: [react()], // slå på React-stödet
  test: {
    environment: "jsdom", // låtsas-webbläsare så att komponenter kan ritas i test
    setupFiles: "./src/setupTests.ts", // fil som körs före testerna (matchers och städning)
  },
});
