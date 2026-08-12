import { NextRequest, NextResponse } from "next/server";
import { getExpert } from "@/services/experts/getExpert";

type RouteContext = {
  params: Promise<{
    slug: string;
  }>;
};

export async function GET(
  _request: NextRequest,
  { params }: RouteContext
) {
  try {
    const { slug } = await params;

    const result = await getExpert(slug);

    return NextResponse.json(result);
  } catch (error) {
    console.error("GET /api/experts/[slug]:", error);

    const message =
      error instanceof Error
        ? error.message
        : "Unable to get expert";

    const status =
      message.toLowerCase().includes("not found")
        ? 404
        : 500;

    return NextResponse.json(
      {
        success: false,
        message,
      },
      { status }
    );
  }
}