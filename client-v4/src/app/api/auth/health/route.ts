// src/app/api/auth/health/route.ts

import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    success: true,
    status: "ok",
    service: "client-v4",
    timestamp: new Date().toISOString(),
  });
}