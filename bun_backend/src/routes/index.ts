import { healthCheck } from "../controllers/health";

export function handleRoutes(req: Request): Response | null {
  const url = new URL(req.url);
  const { pathname } = url;
  const method = req.method;

  if (method === "GET" && pathname === "/health") {
    return healthCheck(req);
  }

  return Response.json({ error: "Route not found" }, { status: 404 });
}
