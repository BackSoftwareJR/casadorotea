import Link from "next/link";
import { blogPosts } from "@/data/blog";
import { OptImg } from "@/components/opt-img";
import { ClosingCta } from "@/components/closing-cta";
import { Calendar, ArrowRight } from "lucide-react";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Blog",
  description:
    "Articoli di Villa Dorotea sulla casa famiglia per anziani autosufficienti, a Carignano e nella cintura sud di Torino.",
  path: "/blog",
});

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("it-IT", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default function BlogPage() {
  return (
    <div className="bg-[#FAF9F6]">
      <header className="mx-auto max-w-3xl px-4 pb-8 pt-10 md:px-6">
        <h1 className="font-serif text-4xl font-semibold text-charcoal md:text-5xl">Blog</h1>
        <p className="mt-4 text-lg leading-relaxed text-charcoal">
          Testi di orientamento per le famiglie. Non sono la descrizione dei servizi della casa: quella sta nelle altre pagine e nella carta dei servizi.
        </p>
      </header>

      <div className="pb-16">
        <ul className="mx-auto max-w-3xl space-y-8 px-4 md:px-6" role="list">
          {blogPosts.map((post, index) => (
            <li key={post.slug}>
              <article className="rounded-2xl border border-charcoal/10 bg-white overflow-hidden shadow-soft transition-shadow hover:shadow-luxury">
                {post.image && (
                  <Link href={`/blog/${post.slug}`} className="block">
                    <div className="relative h-48 w-full overflow-hidden">
                      <OptImg
                        name={post.image.replace(/^.*\//, "").replace(/\.(webp|jpe?g|png)$/i, "")}
                        alt={post.title}
                        width={800}
                        height={600}
                        widths={[480, 800]}
                        sizes="(max-width: 768px) 100vw, 720px"
                        priority={index === 0}
                        fill
                      />
                    </div>
                  </Link>
                )}
                <div className="p-6 md:p-8">
                  <time
                    className="flex items-center gap-2 text-base text-charcoal"
                    dateTime={post.date}
                  >
                    <Calendar className="h-4 w-4" aria-hidden />
                    {formatDate(post.date)}
                  </time>
                  <h2 className="mt-3 font-serif text-xl font-semibold text-charcoal md:text-2xl">
                    <Link
                      href={`/blog/${post.slug}`}
                      className="hover:text-sage focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2"
                    >
                      {post.title}
                    </Link>
                  </h2>
                  <p className="mt-2 text-charcoal/90">{post.excerpt}</p>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="mt-4 inline-flex items-center gap-2 text-sage font-medium hover:text-sage-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2"
                  >
                    Leggi l&apos;articolo
                    <ArrowRight className="h-4 w-4" aria-hidden />
                  </Link>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>
      <ClosingCta />
    </div>
  );
}
