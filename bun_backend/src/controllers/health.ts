export function healthCheck(_req: Request): Response {
  return Response.json({
    status: "ok",
    message: "Server is running",
    timestamp: new Date().toISOString(),
  });
}