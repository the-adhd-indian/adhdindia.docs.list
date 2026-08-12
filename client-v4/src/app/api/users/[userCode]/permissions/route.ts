// src/app/api/users/[userCode]/permissions/route.ts

import { NextRequest, NextResponse } from "next/server";
import { getPermissions } from "@/services/users/getPermissions";

type RouteContext = {
  params: Promise<{
    userCode: string;
  }>;
};

export async function GET(
  _request: NextRequest,
  { params }: RouteContext
) {
  try {
    const { userCode } = await params;

    const result = await getPermissions(
      userCode
    );

    return NextResponse.json(result);
  } catch (error) {
    console.error(
      "GET /api/users/[userCode]/permissions:",
      error
    );

    return NextResponse.json(
      {
        success: false,
        message:
          error instanceof Error
            ? error.message
            : "Unable to get user permissions",
      },
      { status: 500 }
    );
  }
}