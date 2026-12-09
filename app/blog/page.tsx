// app/blog/page.tsx (Server Component)
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getAllPosts } from "@/lib/notion";
import type { BlogPost } from "@/types/post";
import { Badge, Card, Reveal, Section } from "@/components/ui";
import { formatPostDate, sortNewestFirst } from "./format";

const FALLBACK_COVER = "/default-cover.jpg";

function TagList({ tags }: { tags: string[] }) {
  if (tags.length === 0) return null;
  return (
    <div className="flex flex-wrap gap-2">
      {tags.map((tag) => (
        <Badge key={tag}>{tag}</Badge>
      ))}
    </div>
  );
}

function PostLink({ post, className }: { post: BlogPost; className?: string }) {
  // Stretched link: the ::after covers the whole card so the card is one click target.
  return (
    <Link
      href={`/blog/${encodeURIComponent(post.slug)}`}
      className={`after:absolute after:inset-0 after:content-[''] focus-visible:outline-none ${className ?? ""}`}
    >
      {post.title}
    </Link>
  );
}

function FeaturedPost({ post }: { post: BlogPost }) {
  return (
    <Card as="article" spotlight className="grid gap-8 md:grid-cols-2 md:items-center md:gap-12">
      <div className="relative aspect-video overflow-hidden rounded-xl border border-line">
        <Image
          src={post.cover || FALLBACK_COVER}
          alt=""
          fill
          priority
          sizes="(min-width: 1024px) 560px, (min-width: 768px) 45vw, 100vw"
          className="object-cover transition-transform duration-500 motion-safe:group-hover:scale-105"
        />
      </div>
      <div className="flex flex-col items-start gap-5">
        <div className="flex items-center gap-3">
          <Badge accent="templates">Latest</Badge>
          <time className="font-mono text-xs uppercase tracking-widest text-ink-muted">
            {formatPostDate(post.publishDate)}
          </time>
        </div>
        <h3 className="text-balance text-3xl font-semibold leading-tight tracking-tight text-ink md:text-4xl">
          <PostLink post={post} className="group-focus-within:underline" />
        </h3>
        {post.description && (
          <p className="text-pretty text-lg leading-relaxed text-ink-muted">{post.description}</p>
        )}
        <TagList tags={post.tags} />
        <span className="inline-flex items-center gap-2 text-sm font-medium text-brand">
          Read article
          <ArrowRight
            className="h-4 w-4 transition-transform motion-safe:group-hover:translate-x-1"
            aria-hidden="true"
          />
        </span>
      </div>
    </Card>
  );
}

function PostCard({ post }: { post: BlogPost }) {
  return (
    <Card as="article" spotlight className="flex h-full flex-col">
      <div className="relative aspect-video overflow-hidden rounded-xl border border-line">
        <Image
          src={post.cover || FALLBACK_COVER}
          alt=""
          fill
          sizes="(min-width: 1024px) 360px, (min-width: 768px) 45vw, 100vw"
          className="object-cover transition-transform duration-500 motion-safe:group-hover:scale-105"
        />
      </div>
      <div className="mt-6 flex flex-1 flex-col gap-4">
        <time className="font-mono text-xs uppercase tracking-widest text-ink-muted">
          {formatPostDate(post.publishDate)}
        </time>
        <h3 className="text-xl font-semibold leading-snug tracking-tight text-ink">
          <PostLink post={post} className="group-focus-within:underline" />
        </h3>
        {post.description && (
          <p className="line-clamp-3 text-sm leading-relaxed text-ink-muted">{post.description}</p>
        )}
        <div className="mt-auto pt-2">
          <TagList tags={post.tags} />
        </div>
      </div>
    </Card>
  );
}

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Notes on Notion, automation and building calmer workflows.",
};

export default async function BlogPage() {
  const posts = sortNewestFirst(await getAllPosts());
  const [featured, ...rest] = posts;

  return (
    <main>
      <h1 className="sr-only">Notionize Consulting blog</h1>
      <Section
        eyebrow="Blog"
        title="Our blog"
        subtitle="Notes on Notion, automation and building calmer workflows."
      >
        {!featured ? (
          <Card className="mx-auto max-w-2xl text-center">
            <p className="text-lg font-semibold text-ink">No posts yet</p>
            <p className="mt-2 text-ink-muted">
              We are working on our first articles. Check back soon.
            </p>
          </Card>
        ) : (
          <div className="space-y-8">
            {/* Not wrapped in Reveal: its priority cover image is the LCP and must
                be visible before hydration. */}
            <FeaturedPost post={featured} />
            {rest.length > 0 && (
              <ul className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                {rest.map((post, i) => (
                  <Reveal key={post.id} as="li" delay={Math.min(i, 3) * 0.08} className="h-full">
                    <PostCard post={post} />
                  </Reveal>
                ))}
              </ul>
            )}
          </div>
        )}
      </Section>
    </main>
  );
}
