import { existsSync } from "fs";
import path from "path";

/** Il PDF si offre solo se il titolare ha messo il file vero e ha acceso il flag. */
export function cartaPdfReady(): boolean {
  if (process.env.NEXT_PUBLIC_CARTA_SERVIZI_READY !== "true") return false;
  return existsSync(path.join(process.cwd(), "public", "documenti", "carta-dei-servizi.pdf"));
}
