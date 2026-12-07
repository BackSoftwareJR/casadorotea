import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { getPostBySlug, getAllSlugs } from "@/data/blog";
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
  return pageMetadata({
    title: post.title,
    description: post.excerpt,
    path: `/blog/${post.slug}`,
    ogImage: post.image ? { url: post.image, alt: post.title } : undefined,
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

  return (
    <div className="bg-[#FAF9F6]">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: post.title,
          description: post.excerpt,
          datePublished: post.date,
          author: { "@type": "Organization", name: "Villa Dorotea", url: SITE_URL },
          publisher: { "@type": "Organization", name: "Villa Dorotea", url: SITE_URL },
          image: post.image ? `${SITE_URL}${post.image}` : `${SITE_URL}/og-image.jpg`,
          mainEntityOfPage: `${SITE_URL}/blog/${post.slug}`,
        }}
      />
      <article className="mx-auto max-w-3xl px-4 pb-16 pt-28 md:px-6 md:pt-32">
        <nav aria-label="Percorso">
          <Link href="/blog" className="inline-flex min-h-11 items-center gap-2 text-base text-charcoal underline decoration-charcoal/30 underline-offset-4">
            <ArrowLeft className="h-4 w-4" aria-hidden />
            Tutti gli articoli
          </Link>
        </nav>
        {post.image ? (
          <div className="mt-6 overflow-hidden rounded-2xl">
            <Image
              src={post.image}
              alt={post.title}
              width={1200}
              height={800}
              className="h-auto w-full object-cover"
              priority
              sizes="(max-width: 768px) 100vw, 768px"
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
      </article>
      <ClosingCta />
    </div>
  );
}
