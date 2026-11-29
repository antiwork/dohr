import { NextRequest, NextResponse } from "next/server";
import { exchangeCodeForTokens } from "../../../actions";

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const code = searchParams.get("code");

  if (code) {
    try {
      // Saves the tokens to the systems table.
      await exchangeCodeForTokens(code);

      return NextResponse.redirect(new URL("/", request.url));
    } catch (error) {
      console.error("Error exchanging code for tokens:", error);
      return NextResponse.redirect(new URL("/", request.url));
    }
  } else {
    console.error("No code provided");
    return NextResponse.redirect(new URL("/", request.url));
  }
}
