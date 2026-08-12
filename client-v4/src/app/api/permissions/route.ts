// src/app/api/permissions/route.ts

import { NextResponse } from "next/server";
import { getPermissions } from "@/services/permissions/getPermissions";

export async function GET() {
  try {
    const result = await getPermissions();

    return NextResponse.json(result);
  } catch (error) {
    console.error(
      "GET /api/permissions:",
      error
    );

    return NextResponse.json(
      {
        success: false,
        message:
          error instanceof Error
            ? error.message
            : "Unable to get permissions",
      },
      { status: 500 }
    );
  }
}