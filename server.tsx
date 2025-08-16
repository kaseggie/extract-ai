import { serve } from "bun";
import { readFileSync } from "fs";
import { join } from "path";

const isProduction = process.argv.includes("--production");
const port = 3000;

// Build the app bundle once at startup (or on each request in dev)
let appBundle: string | null = null;

async function buildApp() {
  const result = await Bun.build({
    entrypoints: [join(import.meta.dir, "src/index.tsx")],
    target: "browser",
    format: "esm",
    minify: isProduction,
  });
  
  if (result.success && result.outputs.length > 0) {
    return await result.outputs[0].text();
  }
  throw new Error("Build failed");
}

const server = serve({
  port,
  async fetch(req) {
    const url = new URL(req.url);
    
    if (url.pathname === "/" || url.pathname === "/index.html") {
      return new Response(readFileSync(join(import.meta.dir, "index.html")), {
        headers: { "Content-Type": "text/html" },
      });
    }
    
    if (url.pathname === "/src/index.tsx") {
      // In dev mode, rebuild on each request for hot reload
      // In production, use cached bundle
      if (!isProduction || !appBundle) {
        try {
          appBundle = await buildApp();
        } catch (e) {
          console.error("Build error:", e);
          return new Response("Build error", { status: 500 });
        }
      }
      
      return new Response(appBundle, {
        headers: { 
          "Content-Type": "application/javascript",
          "Cache-Control": isProduction ? "max-age=31536000" : "no-cache"
        },
      });
    }
    
    return new Response("Not found", { status: 404 });
  },
});

console.log(`Server running at http://localhost:${port}`);
console.log(isProduction ? "Running in production mode" : "Running in development mode");