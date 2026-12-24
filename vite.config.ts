import { fileURLToPath } from "node:url"
import { defineConfig } from "vite"
import react from "@vitejs/plugin-react"
import tailwindcss from "@tailwindcss/vite"

export default defineConfig({
  base: "/",
  plugins: [
    react(),
    tailwindcss(),
    {
      name: "power-pelican-index",
      configureServer(server) {
        // Serve the directory index from public/ before the React fallback in dev.
        server.middlewares.use((request, _response, next) => {
          if (request.url) {
            request.url = request.url.replace(/^\/power-pelican\/(?=\?|$)/, "/power-pelican/index.html")
          }
          next()
        })
      },
    },
  ],
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
})
