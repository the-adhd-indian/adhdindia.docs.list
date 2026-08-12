import { NextRequest, NextResponse } from "next/server";
import { createExpert } from "@/services/experts/createExpert";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const result = await createExpert(body);

    return NextResponse.json(result, {
      status: 201,
    });
  } catch (error) {
    console.error("POST /api/experts/add:", error);

    return NextResponse.json(
      {
        success: false,
        message:
          error instanceof Error
            ? error.message
            : "Unable to create expert",
      },
      { status: 400 }
    );
  }
}