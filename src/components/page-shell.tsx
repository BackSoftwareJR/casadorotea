import Link from "next/link";
import { JsonLd } from "@/components/json-ld";
import { ClosingCta } from "@/components/closing-cta";
import { SITE_URL } from "@/lib/site";

export function PageShell({
  title,
  intro,
  path,
  children,
  wide = false,
  cta = true,
}: {
  title: string;
  intro?: string;
  path: string;
  children: React.ReactNode;
  wide?: boolean;
  cta?: boolean;
}) {
  const crumbs = [
    { name: "Home", path: "/" },
    { name: title, path },
  ];

  return (
    <div className="bg-[#FAF9F6]">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: crumbs.map((crumb, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: crumb.name,
            item: `${SITE_URL}${crumb.path}`,
          })),
        }}
      />
      <header className="border-b border-charcoal/10 bg-[#F4F1EA] pt-28 pb-10 md:pt-32">
        <div className={`mx-auto px-4 md:px-6 ${wide ? "max-w-5xl" : "max-w-3xl"}`}>
          <nav aria-label="Percorso">
            <ol className="flex flex-wrap items-center gap-2 text-base text-charcoal">
              <li>
                <Link href="/" className="underline decoration-charcoal/30 underline-offset-4 hover:decoration-charcoal">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page">{title}</li>
            </ol>
          </nav>
          <h1 className="mt-4 font-serif text-4xl font-semibold leading-tight text-charcoal md:text-5xl">{title}</h1>
          {intro ? <p className="mt-4 text-lg leading-relaxed text-charcoal">{intro}</p> : null}
        </div>
      </header>
      <div className={`mx-auto px-4 py-12 md:px-6 md:py-16 ${wide ? "max-w-5xl" : "max-w-3xl"}`}>{children}</div>
      {cta ? <ClosingCta /> : null}
    </div>
  );
}
