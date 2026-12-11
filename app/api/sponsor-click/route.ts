import { NextResponse } from "next/server";

const approvedDestinations = [
  "https://example.com",
];

export async function GET(
  request: Request
) {
  const url = new URL(request.url);

  const destination =
    url.searchParams.get("destination");

  if (
    !destination ||
    !approvedDestinations.includes(
      destination
    )
  ) {
    return NextResponse.json(
      {
        error:
          "Destination not approved",
      },
      {
        status: 400,
      }
    );
  }

  return NextResponse.redirect(
    destination
  );
}