import { Elysia } from "elysia";
import { swagger } from "@elysiajs/swagger";
import { cors } from "@elysiajs/cors";
import { routes } from "./routes/index";
import { AppError } from "./utils/errors";

const PORT = Number(process.env.PORT) || 3000;

export function startServer() {
  const app = new Elysia()
    .use(
      cors({
        origin: process.env.ALLOWED_ORIGIN ?? "*",
      }),
    )
    .use(
      swagger({
        documentation: {
          info: {
            title: "ADHD India API",
            version: "1.0.0",
            description: "Backend API for ADHD Friendly Psychs directory",
          },
        },
        path: "/docs",
      }),
    )
    .onError(({ code, error, request, set }) => {
      console.log({
        code,
        method: request.method,
        path: new URL(request.url).pathname,
      });

      console.error (error);
      if (code === "VALIDATION") {
        set.status = 400;
        return {
          success: false,
          message: "Validation error",
          errors: JSON.parse(error.message),
        };
      }

      if (error instanceof AppError) {
        console.error(error.message);
        set.status = error.statusCode;
        return { success: false, message: error.message };
      }

      if (error instanceof Error) {
        console.error(error.message);
        set.status = 500;
        return { success: false, message: "Something went wrong!" };
      }

      set.status = 500;
      return { success: false, message: "Something went wrong!" };
    })
    .use(routes)
    .get("/ping", () => ({ message: "pong" }))
    .listen(PORT);

  console.log(`🚀 Server running at http://localhost:${PORT}`);
  console.log(`📖 Swagger docs at http://localhost:${PORT}/docs`);

  return app;
}
