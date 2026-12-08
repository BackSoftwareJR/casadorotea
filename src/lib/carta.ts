import { existsSync } from "fs";
import path from "path";
/** Path nel repo: src/documenti/carta-dei-servizi.pdf */
export const CARTA_PDF_FILE = path.join("src", "documenti", "carta-dei-servizi.pdf");

/** Il PDF si offre solo se il file vero è nel repo e il flag di build è acceso. */
export function cartaPdfReady(): boolean {
  if (process.env.NEXT_PUBLIC_CARTA_SERVIZI_READY !== "true") return false;
  return existsSync(path.join(process.cwd(), CARTA_PDF_FILE));
}
