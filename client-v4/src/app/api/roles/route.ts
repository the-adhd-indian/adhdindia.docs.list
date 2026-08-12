// src/app/api/roles/route.ts

import { NextResponse } from "next/server";
import { getRoles } from "@/services/roles/getRoles";

export async function GET() {
  try {
    const result = await getRoles();

    return NextResponse.json(result);
  } catch (error) {
    console.error("GET /api/roles:", error);

    return NextResponse.json(
      {
        success: false,
        message:
          error instanceof Error
            ? error.message
            : "Unable to get roles",
      },
      { status: 500 }
    );
  }
}