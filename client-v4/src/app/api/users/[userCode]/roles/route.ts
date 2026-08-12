// src/app/api/users/[userCode]/roles/route.ts

import { NextRequest, NextResponse } from "next/server";
import { getRoles } from "@/services/users/getRoles";
import { assignRole } from "@/services/users/assignRole";
import { removeRole } from "@/services/users/removeRole";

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

    const result = await getRoles(userCode);

    return NextResponse.json(result);
  } catch (error) {
    console.error(
      "GET /api/users/[userCode]/roles:",
      error
    );

    return NextResponse.json(
      {
        success: false,
        message:
          error instanceof Error
            ? error.message
            : "Unable to get user roles",
      },
      { status: 500 }
    );
  }
}

export async function POST(
  request: NextRequest,
  { params }: RouteContext
) {
  try {
    const { userCode } = await params;
    const body = await request.json();

    const result = await assignRole(
      userCode,
      body.roleCode
    );

    return NextResponse.json(result, {
      status: 200,
    });
  } catch (error) {
    console.error(
      "POST /api/users/[userCode]/roles:",
      error
    );

    return NextResponse.json(
      {
        success: false,
        message:
          error instanceof Error
            ? error.message
            : "Unable to assign role",
      },
      { status: 400 }
    );
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: RouteContext
) {
  try {
    const { userCode } = await params;
    const body = await request.json();

    const result = await removeRole(
      userCode,
      body.roleCode
    );

    return NextResponse.json(result);
  } catch (error) {
    console.error(
      "DELETE /api/users/[userCode]/roles:",
      error
    );

    return NextResponse.json(
      {
        success: false,
        message:
          error instanceof Error
            ? error.message
            : "Unable to remove role",
      },
      { status: 400 }
    );
  }
}