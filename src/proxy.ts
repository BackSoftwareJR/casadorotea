import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

/** Un solo indirizzo: https://casadorotea.com. Vale se la richiesta arriva all'app. */
export function proxy(request: NextRequest) {
  const host = request.headers.get("host") || "";
  const hostname = host.split(":")[0].toLowerCase();
  const proto = request.headers.get("x-forwarded-proto")?.split(",")[0]?.trim();
  const publicHost = hostname === "casadorotea.com" || hostname === "www.casadorotea.com";
  if (publicHost && (hostname === "www.casadorotea.com" || proto === "http")) {
    const url = request.nextUrl.clone();
    url.protocol = "https";
    url.hostname = "casadorotea.com";
    url.port = "";
    return NextResponse.redirect(url, 301);
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image).*)"],
};
