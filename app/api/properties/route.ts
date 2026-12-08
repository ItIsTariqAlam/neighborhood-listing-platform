import { NextResponse } from "next/server";
import { supabaseServer } from "@/src/lib/supabaseServer";

export async function GET() {
  try {
    const { data, error } = await supabaseServer
      .from("properties")
      .select(
        "property_id,address,price,bedrooms,bathrooms,square_feet"
      );

    if (error) {
  console.log(error);

  return NextResponse.json(
    { error: error.message },
    { status: 500 }
  );
}

    return NextResponse.json(data);
  } catch {
    return NextResponse.json(
      { error: "Unexpected server error." },
      { status: 500 }
    );
  }
}