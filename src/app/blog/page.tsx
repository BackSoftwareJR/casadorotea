import Link from "next/link";
import Image from "next/image";
import { blogPosts } from "@/data/blog";
import { Section } from "@/components/section";
import { Calendar, ArrowRight } from "lucide-react";

export const metadata = {
  title: "Blog | Villa Dorotea",
  description: "Articoli su benessere, terza età e vita in Casa Famiglia. Consigli e riflessioni dal nostro approccio olistico.",
};

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("it-IT", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default function BlogPage() {
  return (
    <div className="bg-cream">
      <Section className="py-16 md:py-24" noAnimation>
        <div className="mx-auto max-w-3xl px-4 md:px-6">
          <h1 className="font-serif text-3xl font-semibold text-charcoal md:text-4xl">
            Blog
          </h1>
          <p className="mt-4 text-lg text-charcoal/90">
            Riflessioni e consigli su benessere, terza età e vita in Casa Famiglia.
          </p>
        </div>
      </Section>

      <Section className="pb-24" noAnimation>
        <ul className="mx-auto max-w-3xl space-y-8 px-4 md:px-6" role="list">
          {blogPosts.map((post) => (
            <li key={post.slug}>
              <article className="rounded-2xl border border-charcoal/10 bg-white overflow-hidden shadow-soft transition-shadow hover:shadow-luxury">
                {post.image && (
                  <Link href={`/blog/${post.slug}`} className="block">
                    <div className="relative h-48 w-full overflow-hidden">
                      <Image
                        src={post.image}
                        alt={post.title}
                        fill
                        className="object-cover transition-transform hover:scale-105"
                      />
                    </div>
                  </Link>
                )}
                <div className="p-6 md:p-8">
                  <time
                    className="flex items-center gap-2 text-sm text-charcoal/70"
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
      </Section>
    </div>
  );
}
