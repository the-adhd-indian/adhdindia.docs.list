import { Elysia } from "elysia";
import { healthCheck } from "../controllers/health";

export const healthRoutes = new Elysia({ prefix: "/health" })
  .get("/", healthCheck, {
    detail: {
      tags: ["General"],
      summary: "Health check",
    },
  });