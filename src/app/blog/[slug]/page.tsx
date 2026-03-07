import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { getPostBySlug, getAllSlugs } from "@/data/blog";
import { Section } from "@/components/section";
import { Calendar, User, ArrowLeft } from "lucide-react";
import type { Metadata } from "next";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return { title: "Articolo non trovato" };
  return {
    title: `${post.title} | Blog Villa Dorotea`,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
    },
  };
}

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("it-IT", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function renderContent(content: string) {
  const lines = content.split("\n");
  const nodes: React.ReactNode[] = [];
  let inList = false;
  let listItems: string[] = [];

  lines.forEach((line) => {
    if (line.startsWith("## ")) {
      if (inList) {
        nodes.push(
          <ul key={nodes.length} className="list-disc space-y-1 pl-6 text-charcoal/90">
            {listItems.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        );
        listItems = [];
        inList = false;
      }
      nodes.push(
        <h2 key={nodes.length} className="mt-8 font-serif text-xl font-semibold text-charcoal md:mt-10 md:text-2xl">
          {line.replace(/^## /, "")}
        </h2>
      );
      return;
    }
    if (line.startsWith("- ")) {
      inList = true;
      listItems.push(line.replace(/^- /, ""));
      return;
    }
    if (inList && listItems.length > 0) {
      nodes.push(
        <ul key={nodes.length} className="list-disc space-y-1 pl-6 text-charcoal/90">
          {listItems.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>
      );
      listItems = [];
      inList = false;
    }
    if (line.trim() === "") {
      return;
    }
    nodes.push(
      <p key={nodes.length} className="mt-4 leading-relaxed text-charcoal/90">
        {line}
      </p>
    );
  });

  if (inList && listItems.length > 0) {
    nodes.push(
      <ul key={nodes.length} className="list-disc space-y-1 pl-6 text-charcoal/90">
        {listItems.map((item, i) => (
          <li key={i}>{item}</li>
        ))}
      </ul>
    );
  }

  return nodes;
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  return (
    <div className="bg-cream">
      <Section className="py-12 md:py-16" noAnimation>
        <div className="mx-auto max-w-3xl px-4 md:px-6">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-charcoal/80 hover:text-sage focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden />
            Tutti gli articoli
          </Link>
          {post.image && (
            <div className="mt-6 overflow-hidden rounded-2xl">
              <Image
                src={post.image}
                alt={post.title}
                width={1200}
                height={600}
                className="h-auto w-full object-cover"
                priority
              />
            </div>
          )}
          <article className={post.image ? "mt-6" : "mt-6"}>
            <h1 className="font-serif text-3xl font-semibold text-charcoal md:text-4xl">
              {post.title}
            </h1>
            <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-charcoal/70">
              <span className="flex items-center gap-2">
                <Calendar className="h-4 w-4" aria-hidden />
                <time dateTime={post.date}>{formatDate(post.date)}</time>
              </span>
              <span className="flex items-center gap-2">
                <User className="h-4 w-4" aria-hidden />
                {post.author}
              </span>
            </div>
            <div className="prose prose-charcoal mt-8 max-w-none">
              {renderContent(post.content)}
            </div>
          </article>
        </div>
      </Section>
    </div>
  );
}
