// src/app/api/auth/register/route.ts

import { NextRequest, NextResponse } from "next/server";
import { register } from "@/services/auth/register";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const result = await register(body);

    return NextResponse.json(result, {
      status: 201,
    });
  } catch (error) {
    console.error("POST /api/auth/register:", error);

    return NextResponse.json(
      {
        success: false,
        message:
          error instanceof Error
            ? error.message
            : "Unable to register",
      },
      { status: 400 }
    );
  }
}