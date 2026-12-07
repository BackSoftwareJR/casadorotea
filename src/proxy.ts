import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

/** Un solo indirizzo pubblico: www va sull'apex. L'HTTP lo chiude già l'hosting. */
export function proxy(request: NextRequest) {
  const host = request.headers.get("host") || "";
  const hostname = host.split(":")[0].toLowerCase();
  if (hostname === "www.casadorotea.com") {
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
