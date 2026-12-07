import Link from "next/link";
import { CookieSettingsButton } from "@/components/cookie-settings-button";
import { ADDRESS_LINE, EMAIL, NAV, PHONE_DISPLAY, PHONE_TEL, REA, VAT, WHATSAPP_URL } from "@/lib/site";
import { logo } from "@/lib/photos";

export function Footer() {
  return (
    <footer className="border-t border-charcoal/10 bg-[#F7F7F5] py-12 text-charcoal">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 md:grid-cols-3 md:px-8">
        <div>
          <Link href="/" className="inline-flex items-center gap-3 font-serif text-2xl font-semibold text-charcoal">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={logo.src} alt="" width={48} height={48} className="h-12 w-12 object-contain" decoding="async" />
            Villa Dorotea
          </Link>
          <p className="mt-3 text-base leading-relaxed text-charcoal">
            Casa famiglia per anziani autosufficienti
            <br />
            {ADDRESS_LINE}
          </p>
          <p className="mt-3 text-base text-charcoal">
            P. IVA {VAT}
            <br />
            REA {REA}
          </p>
        </div>

        <div>
          <h2 className="font-serif text-xl font-semibold text-charcoal">Pagine</h2>
          <ul className="mt-3 space-y-2">
            <li>
              <Link href="/#chi-siamo" className="inline-flex min-h-11 items-center text-base text-charcoal underline decoration-charcoal/30 underline-offset-4">
                La casa
              </Link>
            </li>
            {NAV.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="inline-flex min-h-11 items-center text-base text-charcoal underline decoration-charcoal/30 underline-offset-4">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-serif text-xl font-semibold text-charcoal">Contatti</h2>
          <ul className="mt-3 space-y-2 text-base">
            <li>
              <a href={PHONE_TEL} data-track="click_to_call" data-track-location="footer" className="inline-flex min-h-11 items-center underline decoration-charcoal/30 underline-offset-4">
                {PHONE_DISPLAY}
              </a>
            </li>
            <li>
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" data-track="whatsapp_click" data-track-location="footer" className="inline-flex min-h-11 items-center underline decoration-charcoal/30 underline-offset-4">
                WhatsApp
              </a>
            </li>
            <li>
              <a href={`mailto:${EMAIL}`} className="inline-flex min-h-11 items-center underline decoration-charcoal/30 underline-offset-4">
                {EMAIL}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="mx-auto mt-10 flex max-w-6xl flex-col gap-3 border-t border-charcoal/10 px-5 pt-6 text-lg text-charcoal md:flex-row md:flex-wrap md:items-center md:gap-x-6 md:px-8">
        <Link href="/privacy-policy" className="inline-flex min-h-11 items-center underline decoration-charcoal/30 underline-offset-4">
          Privacy
        </Link>
        <Link href="/cookie-policy" className="inline-flex min-h-11 items-center underline decoration-charcoal/30 underline-offset-4">
          Cookie
        </Link>
        <CookieSettingsButton className="inline-flex min-h-11 items-center underline decoration-charcoal/30 underline-offset-4" />
        <p>© {new Date().getFullYear()} Villa Dorotea</p>
      </div>
    </footer>
  );
}
