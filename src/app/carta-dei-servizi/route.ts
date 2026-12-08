import { readFile } from "fs/promises";
import path from "path";
import { NextResponse } from "next/server";
import { CARTA_PDF_FILE } from "@/lib/carta";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** Il PDF non sta in public/: Hostinger risponderebbe 404 prima di Node. */
export async function GET() {
  try {
    const pdf = await readFile(path.join(process.cwd(), CARTA_PDF_FILE));
    return new NextResponse(new Uint8Array(pdf), {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": 'inline; filename="carta-dei-servizi.pdf"',
        "Cache-Control": "private, no-store",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch {
    return new NextResponse("La carta dei servizi non è ancora disponibile.", {
      status: 404,
      headers: { "Content-Type": "text/plain; charset=utf-8" },
    });
  }
}
