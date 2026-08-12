import { NextRequest, NextResponse } from "next/server";
import { login } from "@/services/auth/login";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const result = await login(body);

    return NextResponse.json(result, {
      status: 200,
    });
  } catch (error) {
    console.error("POST /api/auth/login:", error);

    return NextResponse.json(
      {
        success: false,
        message:
          error instanceof Error
            ? error.message
            : "Unable to login",
      },
      { status: 400 }
    );
  }
}