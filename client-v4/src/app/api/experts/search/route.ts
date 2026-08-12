import { NextRequest, NextResponse } from "next/server";
import { searchExperts } from "@/services/experts/searchExperts";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);

    const result = await searchExperts({
      city: searchParams.get("city"),
      profession: searchParams.get("profession"),
      mode: searchParams.get("mode"),
      page: Number(searchParams.get("page") ?? 1),
      limit: Number(searchParams.get("limit") ?? 10),
    });

    return NextResponse.json(result);
  } catch (error) {
    console.error("GET /api/experts/search:", error);

    return NextResponse.json(
      {
        success: false,
        message:
          error instanceof Error
            ? error.message
            : "Unable to search experts",
      },
      { status: 500 }
    );
  }
}