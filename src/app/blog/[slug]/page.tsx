import { notFound } from "next/navigation";
import Link from "next/link";
import { getPostBySlug, getAllSlugs } from "@/data/blog";
import { OptImg } from "@/components/opt-img";
import { Markdown } from "@/components/markdown";
import { ClosingCta } from "@/components/closing-cta";
import { Calendar, User, ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import { pageMetadata, SITE_URL } from "@/lib/site";
import { JsonLd } from "@/components/json-ld";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return { title: "Articolo non trovato" };
  const imageName = post.image?.split("/").pop()?.replace(/\.(webp|jpe?g|png)$/i, "");
  return pageMetadata({
    title: post.title,
    description: post.excerpt,
    path: `/blog/${post.slug}`,
    ogImage: imageName ? { url: `/images/opt/${imageName}-800.webp`, alt: post.title } : undefined,
  });
}

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("it-IT", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();
  const imageName = post.image?.split("/").pop()?.replace(/\.(webp|jpe?g|png)$/i, "");

  return (
    <div className="bg-[#FAF9F6]">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: post.title,
          description: post.excerpt,
          datePublished: post.date,
          dateModified: post.date,
          author: { "@type": "Organization", name: "Villa Dorotea", url: SITE_URL },
          publisher: { "@type": "Organization", name: "Villa Dorotea", url: SITE_URL },
          image: imageName ? `${SITE_URL}/images/opt/${imageName}-800.webp` : `${SITE_URL}/og-image.jpg`,
          mainEntityOfPage: `${SITE_URL}/blog/${post.slug}`,
        }}
      />
      <article className="mx-auto max-w-3xl px-4 pb-16 pt-10 md:px-6">
        <nav aria-label="Percorso">
          <Link href="/blog" className="inline-flex min-h-11 items-center gap-2 text-base text-charcoal underline decoration-charcoal/30 underline-offset-4">
            <ArrowLeft className="h-4 w-4" aria-hidden />
            Tutti gli articoli
          </Link>
        </nav>
        {post.image ? (
          <div className="relative mt-6 aspect-[4/3] overflow-hidden rounded-2xl">
            <OptImg
              name={imageName || "IMG_0515"}
              alt={post.title}
              width={800}
              height={600}
              widths={[480, 800]}
              sizes="(max-width: 768px) 100vw, 720px"
              priority
              fill
            />
          </div>
        ) : null}
        <h1 className="mt-6 font-serif text-4xl font-semibold text-charcoal md:text-5xl">{post.title}</h1>
        <p className="mt-4 text-base leading-relaxed text-charcoal">
          Articolo di carattere generale. I servizi di Villa Dorotea sono quelli descritti nelle pagine della casa e nella carta dei servizi, non in questo testo.
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-4 text-base text-charcoal">
          <span className="flex items-center gap-2">
            <Calendar className="h-4 w-4" aria-hidden />
            <time dateTime={post.date}>{formatDate(post.date)}</time>
          </span>
          <span className="flex items-center gap-2">
            <User className="h-4 w-4" aria-hidden />
            {post.author}
          </span>
        </div>
        <div className="mt-8">
          <Markdown content={post.content} />
        </div>
        <nav className="mt-12" aria-label="Pagine della casa">
          <h2 className="font-serif text-2xl font-semibold text-charcoal">Pagine della casa</h2>
          <ul className="mt-3 space-y-2 text-base">
            <li><Link className="text-sage underline decoration-sage/40 underline-offset-4" href="/casa-famiglia">Che cos&apos;è una casa famiglia</Link></li>
            <li><Link className="text-sage underline decoration-sage/40 underline-offset-4" href="/ingresso">Come funziona l&apos;ingresso</Link></li>
            <li><Link className="text-sage underline decoration-sage/40 underline-offset-4" href="/domande-frequenti">Domande frequenti</Link></li>
            <li><Link className="text-sage underline decoration-sage/40 underline-offset-4" href="/contatti">Contatti</Link></li>
          </ul>
        </nav>
      </article>
      <ClosingCta />
    </div>
  );
}
