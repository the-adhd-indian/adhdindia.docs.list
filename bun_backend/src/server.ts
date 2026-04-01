import { handleCors, corsHeaders } from "./middleware/cors";
import { handleRoutes } from "./routes/index";

const PORT = Number(process.env.PORT) || 3000;

export function startServer() {
  const server = Bun.serve({
    port: PORT,

    fetch(req) {
      const corsResponse = handleCors(req);
      if (corsResponse) return corsResponse;

      const routeResponse = handleRoutes(req);
      if (routeResponse) {
        Object.entries(corsHeaders).forEach(([key, value]) => {
          routeResponse.headers.set(key, value);
        });
        return routeResponse;
      }

      return Response.json({ error: "Not found" }, { status: 404 });
    },

    error(err) {
      console.error("Server error:", err);
      return Response.json({ error: "Internal server error" }, { status: 500 });
    },
  });

  console.log(`🚀 Server running at http://localhost:${server.port}`);
}