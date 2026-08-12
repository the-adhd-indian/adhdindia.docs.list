// src/app/api/experts/filter/route.ts

import { NextResponse } from "next/server";
import { getFilters } from "@/services/experts/getFilters";

export async function GET() {
  try {
    const result = await getFilters();

    return NextResponse.json(result);
  } catch (error) {
    console.error("GET /api/experts/filter:", error);

    return NextResponse.json(
      {
        success: false,
        message:
          error instanceof Error
            ? error.message
            : "Unable to get expert filters",
      },
      { status: 500 }
    );
  }
}