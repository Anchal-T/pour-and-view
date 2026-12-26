import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { contactApi, MESSAGES_FILE } from "./contact-api";
import { componentTagger } from "lovable-tagger";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
    // Vite's defaults plus the stored contact messages, which must stay private.
    fs: { deny: [".env", ".env.*", "*.{crt,pem}", MESSAGES_FILE] },
  },
  plugins: [
    react(),
    contactApi(),
    mode === 'development' &&
    componentTagger(),
  ].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));
