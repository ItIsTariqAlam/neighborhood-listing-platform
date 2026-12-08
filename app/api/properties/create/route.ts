import { NextRequest, NextResponse } from "next/server";
import { PropertySchema } from "@/src/schemas/property";

export async function POST(
  request: NextRequest
) {
  try {
    const body = await request.json();

    const validated =
      PropertySchema.safeParse(body);

    if (!validated.success) {
      return NextResponse.json(
        { error: "Invalid property data." },
        { status: 400 }
      );
    }

    return NextResponse.json({
      message: "Property accepted."
    });
  } catch {
    return NextResponse.json(
      { error: "Unexpected server error." },
      { status: 500 }
    );
  }
}