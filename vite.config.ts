import { reactRouter } from "@react-router/dev/vite";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [tailwindcss(), reactRouter()],
  optimizeDeps: {
    // Skip the dev dependency optimizer to avoid Windows EPERM issues in this workspace.
    noDiscovery: true,
  },
  resolve: {
    tsconfigPaths: true,
  },
});
