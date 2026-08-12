// src/app/api/auth/me/route.ts

import { NextResponse } from "next/server";
import { me } from "@/services/auth/me";

export async function GET() {
  try {
    const result = await me();

    return NextResponse.json(result, {
      status: 200,
    });
  } catch (error) {
    console.error("GET /api/auth/me:", error);

    return NextResponse.json(
      {
        success: false,
        message:
          error instanceof Error
            ? error.message
            : "Unable to get current user",
      },
      { status: 401 }
    );
  }
}