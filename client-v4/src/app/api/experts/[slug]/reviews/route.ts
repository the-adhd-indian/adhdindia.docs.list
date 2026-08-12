import { NextRequest, NextResponse } from "next/server";
import { createReview } from "@/services/reviews/createReview";
import { getReviews } from "@/services/reviews/getReviews";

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

    const result = await getReviews(slug);

    return NextResponse.json(result);
  } catch (error) {
    console.error(
      "GET /api/experts/[slug]/reviews:",
      error
    );

    return NextResponse.json(
      {
        success: false,
        message:
          error instanceof Error
            ? error.message
            : "Unable to get reviews",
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
    const { slug } = await params;
    const body = await request.json();

    const result = await createReview(
      slug,
      body
    );

    return NextResponse.json(result, {
      status: 201,
    });
  } catch (error) {
    console.error(
      "POST /api/experts/[slug]/reviews:",
      error
    );

    const message =
      error instanceof Error
        ? error.message
        : "Unable to create review";

    const status =
      message.toLowerCase().includes("unauthorized")
        ? 401
        : message.toLowerCase().includes("forbidden")
          ? 403
          : 400;

    return NextResponse.json(
      {
        success: false,
        message,
      },
      { status }
    );
  }
}