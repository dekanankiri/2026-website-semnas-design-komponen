import { NextResponse } from "next/server";
import { NextRequest } from "next/server";

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|static|img|api).*)"],
};

export async function middleware(request: NextRequest) {
  return NextResponse.next();
}
